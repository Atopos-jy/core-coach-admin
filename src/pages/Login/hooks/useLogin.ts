// pages/Login/hooks/useLogin.ts
import { emailLogin, getCaptcha, getUserInfo, login } from '@/services/login';
import type {
  AuthInfoResponse,
  CaptchaResponse,
  LoginFormValues,
  LoginParams,
} from '@/types';
import { setSessionId, setTokens, startTokenRefresher } from '@/utils/auth';
import { setUserInfo } from '@/utils/storage';
import { useNavigate } from '@umijs/max';
import { message } from 'antd';
import { useState } from 'react';

export const useLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [captchaData, setCaptchaData] = useState<CaptchaResponse | null>(null);

  const fetchCaptcha = async () => {
    try {
      const res = await getCaptcha();
      setCaptchaData({
        captcha_id: res.captcha_id,
        base64: res.base64,
      });
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleLogin = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      // 根据登录类型构造参数
      const loginParams: LoginParams = {
        remember_me: values.remember_me,
      };

      if (values.loginType === 'account') {
        // 账号密码登录
        loginParams.account = values.account;
        loginParams.password = values.password;
        loginParams.captcha_id = values.captcha_id;
        loginParams.captcha_code = values.captcha_code;
      } else {
        // 邮箱登录
        loginParams.email = values.email;
        loginParams.captcha = values.captcha;
      }

      // 根据登录类型调用不同接口
      const res =
        values.loginType === 'email'
          ? await emailLogin({ email: values.email!, captcha: values.captcha! })
          : await login(loginParams);

      // 后端返回的数据结构：
      const {
        accessToken,
        refreshToken,
        accessExpire,
        refreshExpire,
        sessionId,
        userId,
        username,
        avatar_url,
      } = res;

      // 存储双 token 及各自过期时间（分钟）
      setTokens(accessToken, refreshToken, accessExpire, refreshExpire);

      // 存储 sessionId
      setSessionId(sessionId);

      // 获取完整用户信息（含 permissions 和 menus）并存储
      try {
        const authInfo = (await getUserInfo()) as AuthInfoResponse;
        setUserInfo({
          userId: authInfo.user_id,
          username: authInfo.username,
          avatar_url: authInfo.avatar_url,
          account: authInfo.account,
          email: authInfo.email,
          role_id: authInfo.role_id,
          role_name: authInfo.role_name,
          permissions: authInfo.permissions,
          menus: authInfo.menus,
        });
      } catch {
        // 降级：接口失败时用登录返回的基本信息
        setUserInfo({ userId, username, avatar_url });
      }

      // 启动主动刷新定时器
      startTokenRefresher();

      // 通知其他 model 用户已切换，重新获取用户信息
      window.dispatchEvent(new Event('auth:login'));

      // 处理”记住我”
      if (values.remember_me) {
        localStorage.setItem(
          'rememberedUsername',
          values.account || values.email || '',
        );
      } else {
        localStorage.removeItem('rememberedUsername');
      }

      message.success('登录成功');
      navigate('/dashboard');
    } catch (error) {
      if (values.loginType === 'account') {
        fetchCaptcha();
      }
      message.error(error instanceof Error ? error.message : '登录失败');
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    captchaData,
    fetchCaptcha,
    handleLogin,
  };
};
