import { getCaptcha, login, sendEmailCode } from '@/services/login';
import { LoginFormPage, ProFormCheckbox } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { ConfigProvider, message, Tabs, theme } from 'antd';
import React, { useEffect, useState } from 'react';
import AccountLoginForm from './components/AccountLoginForm';
import EmailLoginForm from './components/EmailLoginForm';

interface LoginFormValues {
  username?: string;
  password?: string;
  email?: string;
  captcha?: string;
  captchaId?: string;
  rememberMe: boolean;
  loginType: 'account' | 'email';
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loginType, setLoginType] = useState<'account' | 'email'>('account');
  const [captchaData, setCaptchaData] = useState<{
    image: string;
    captchaId: string;
  } | null>(null);

  // 获取图形验证码
  const fetchCaptcha = async () => {
    try {
      const res = await getCaptcha();
      setCaptchaData(res);
    } catch (error) {
      message.error('获取验证码失败');
    }
  };

  useEffect(() => {
    if (loginType === 'account') {
      fetchCaptcha();
    }
  }, [loginType]);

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
      localStorage.setItem('token', res.token);
      localStorage.setItem('userInfo', JSON.stringify(res.userInfo));
      if (values.rememberMe) {
        localStorage.setItem(
          'rememberedUsername',
          values.username || values.email || '',
        );
      } else {
        localStorage.removeItem('rememberedUsername');
      }
      message.success('登录成功');
      navigate('/dashboard');
    } catch {
      if (loginType === 'account') {
        fetchCaptcha();
      }
    } finally {
      setLoading(false);
    }
  };

  const rememberedUsername = localStorage.getItem('rememberedUsername') || '';

  return (
    <div
      style={{
        backgroundColor: '#0d0d0d',
        height: '100vh',
      }}
    >
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#FF7A00',
            borderRadius: 8,
            colorBgContainer: 'rgba(255, 255, 255, 0.05)',
            colorBorder: '#333',
          },
          components: {
            Input: {
              colorBgContainer: 'rgba(255, 255, 255, 0.05)',
              colorBorder: '#333',
              activeBorderColor: '#FF7A00',
              hoverBorderColor: '#FF7A00',
            },
            Tabs: {
              itemActiveColor: '#FF7A00',
              itemHoverColor: '#FF7A00',
              itemSelectedColor: '#FF7A00',
              inkBarColor: '#FF7A00',
            },
            Checkbox: {
              colorPrimary: '#FF7A00',
              colorPrimaryHover: '#FF7A00',
            },
          },
        }}
      >
        <LoginFormPage
          backgroundImageUrl="https://mdn.alipayobjects.com/huamei_gcee1x/afts/img/A*y0ZTS6WLwvgAAAAAAAAAAAAADml6AQ/fmt.webp"
          backgroundVideoUrl="https://gw.alipayobjects.com/v/huamei_gcee1x/afts/video/jXRBRK_VAwoAAAAAAAAAAAAAK4eUAQBr"
          logo="/favicon.ico"
          title="核心力量"
          subTitle="少儿跑酷品牌数字化管理中枢"
          containerStyle={{
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
          }}
          activityConfig={{
            style: {
              boxShadow: '0px 0px 8px rgba(0, 0, 0, 0.2)',
              color: '#fff',
              borderRadius: 8,
              backgroundColor: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(4px)',
            },
            title: '掌控核心，引领未来',
            subTitle: '为品牌提供全方位数字化管理方案',
            action: (
              <div
                style={{ color: '#FF7A00', fontWeight: 600, cursor: 'pointer' }}
              >
                了解更多
              </div>
            ),
          }}
          onFinish={handleLogin}
          submitter={{
            searchConfig: {
              submitText: '登录',
            },
            submitButtonProps: {
              loading: loading,
              size: 'large',
              style: {
                width: '100%',
                background: '#FF7A00',
                border: 'none',
                borderRadius: 8,
                height: 48,
                fontSize: 16,
                fontWeight: 600,
              },
            },
          }}
          initialValues={{
            rememberMe: !!rememberedUsername,
            username: rememberedUsername,
            loginType: 'account',
          }}
        >
          <Tabs
            centered
            activeKey={loginType}
            onChange={(activeKey) =>
              setLoginType(activeKey as 'account' | 'email')
            }
            items={[
              { key: 'account', label: '账号密码登录' },
              { key: 'email', label: '邮箱登录' },
            ]}
            style={{ marginBottom: 24 }}
          />

          {loginType === 'account' && (
            <AccountLoginForm
              captchaData={captchaData}
              onRefreshCaptcha={fetchCaptcha}
            />
          )}

          {loginType === 'email' && (
            <EmailLoginForm
              onGetCaptcha={async (email) => {
                await sendEmailCode(email);
                message.success('验证码已发送至邮箱');
              }}
            />
          )}

          <div
            style={{
              marginBottom: 24,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <ProFormCheckbox name="rememberMe" noStyle>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>记住密码</span>
            </ProFormCheckbox>
            <span
              style={{ color: '#FF7A00', fontSize: 13, cursor: 'pointer' }}
              onClick={() => message.info('请联系超级管理员重置密码')}
            >
              忘记密码？
            </span>
          </div>
        </LoginFormPage>
      </ConfigProvider>
    </div>
  );
};

export default Login;
