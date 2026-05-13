import { getCaptcha, login } from '@/services/login';
import type { CaptchaResult, LoginFormValues } from '@/types';
import { useNavigate } from '@umijs/max';
import { message } from 'antd';
import { useState } from 'react';

/**
 * 登录模块自定义 Hook
 * 负责处理登录逻辑、状态管理及验证码获取
 */
export const useLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [captchaData, setCaptchaData] = useState<CaptchaResult | null>(null);

  /**
   * 获取图形验证码
   */
  const fetchCaptcha = async () => {
    try {
      const res = await getCaptcha();
      setCaptchaData(res);
    } catch (error) {
      message.error('获取验证码失败');
    }
  };

  /**
   * 处理登录提交
   */
  const handleLogin = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const res = await login({
        username: values.username || values.email || '',
        password: values.password,
        captcha: values.captcha,
        captchaId: captchaData?.captchaId,
        rememberMe: values.rememberMe,
      });

      // 存储认证信息
      localStorage.setItem('token', res.token);
      localStorage.setItem('userInfo', JSON.stringify(res.userInfo));

      // 处理“记住我”
      if (values.rememberMe) {
        localStorage.setItem(
          'rememberedUsername',
          values.username || (values as any).email || '',
        );
      } else {
        localStorage.removeItem('rememberedUsername');
      }

      message.success('登录成功');
      navigate('/dashboard');
    } catch (error) {
      // 登录失败且是账号模式时，刷新验证码
      if (values.loginType === 'account') {
        fetchCaptcha();
      }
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
