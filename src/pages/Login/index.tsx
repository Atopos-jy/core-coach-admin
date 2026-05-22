import bgImage from '@/assets/images/images.png';
import {
  loginComponentToken,
  loginDarkToken,
  PRIMARY_COLOR,
} from '@/config/theme';
import { sendEmailCode } from '@/services/login';
import {
  LoginFormPage,
  ProFormCheckbox,
  ProFormText,
  type ProFormInstance,
} from '@ant-design/pro-components';
import { ConfigProvider, message, Tabs, theme } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import AccountLoginForm from './components/AccountLoginForm';
import EmailLoginForm from './components/EmailLoginForm';
import ForgotPassword from './components/ForgotPassword';
import { useLogin } from './hooks/useLogin';
import styles from './index.module.less';

const Login: React.FC = () => {
  const formRef = useRef<ProFormInstance>();
  const [loginType, setLoginType] = useState<'account' | 'email'>('account');
  const [pageType, setPageType] = useState<'login' | 'forgot'>('login');
  const { loading, captchaData, fetchCaptcha, handleLogin } = useLogin();

  useEffect(() => {
    if (loginType === 'account') {
      fetchCaptcha();
    }
  }, [loginType]);

  // 验证码数据更新后，设置 captcha_id 到表单
  useEffect(() => {
    if (captchaData?.captcha_id) {
      formRef.current?.setFieldsValue({ captcha_id: captchaData.captcha_id });
    }
  }, [captchaData]);

  const rememberedUsername = localStorage.getItem('rememberedUsername') || '';

  if (pageType === 'forgot') {
    return <ForgotPassword onBack={() => setPageType('login')} />;
  }

  return (
    <div className={styles['login-page']}>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: loginDarkToken,
          components: loginComponentToken,
        }}
      >
        <LoginFormPage
          formRef={formRef}
          backgroundImageUrl={bgImage}
          logo="/favicon.ico"
          title="核心力量"
          subTitle="少儿跑酷品牌数字化管理中心"
          activityConfig={undefined}
          containerStyle={{
            backgroundColor: 'rgba(20, 19, 19, 0.65)',
            backdropFilter: 'blur(4px)',
            width: 500,
            borderRadius: 16,
          }}
          onFinish={handleLogin}
          submitter={{
            searchConfig: { submitText: '登录' },
            submitButtonProps: {
              loading: loading,
              size: 'large',
              style: {
                width: '100%',
                background: PRIMARY_COLOR,
                border: 'none',
                borderRadius: 8,
                height: 48,
                fontSize: 16,
                fontWeight: 600,
              },
            },
          }}
          initialValues={{
            remember_me: !!rememberedUsername,
            account: rememberedUsername,
            loginType: 'account',
          }}
        >
          <Tabs
            centered
            activeKey={loginType}
            onChange={(activeKey) => {
              const type = activeKey as 'account' | 'email';
              setLoginType(type);
              formRef.current?.resetFields([
                'account',
                'password',
                'email',
                'captcha_code',
                'loginType',
              ]);
              formRef.current?.setFieldsValue({ loginType: type });
            }}
            items={[
              { key: 'account', label: '账号密码登录' },
              { key: 'email', label: '邮箱登录' },
            ]}
            className="mb-6"
          />

          <ProFormText name="loginType" hidden />

          {loginType === 'account' && (
            <AccountLoginForm
              captchaData={captchaData}
              onRefreshCaptcha={fetchCaptcha}
            />
          )}

          {loginType === 'email' && (
            <EmailLoginForm
              onGetCaptcha={async (email: string) => {
                await sendEmailCode(email);
                message.success('验证码已发送至邮箱');
              }}
            />
          )}

          <div className="flex justify-between items-center mb-6">
            <ProFormCheckbox name="rememberMe" noStyle>
              <span className="text-white/60 text-sm text-primary">记住我</span>
            </ProFormCheckbox>
            <span
              className="cursor-pointer text-theme text-sm"
              onClick={() => setPageType('forgot')}
            >
              忘记密码？
            </span>
          </div>

          <div className="text-center mt-3">
            <span className="text-white/30 text-s">
              还没有账号？请联系管理员尽快注册
            </span>
          </div>
        </LoginFormPage>
      </ConfigProvider>
    </div>
  );
};

export default Login;
