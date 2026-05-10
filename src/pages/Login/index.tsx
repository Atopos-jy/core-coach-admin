import { sendEmailCode } from '@/services/login';
import {
  LoginFormPage,
  ProFormCheckbox,
  type ProFormInstance,
} from '@ant-design/pro-components';
import { ConfigProvider, message, Tabs, theme } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import AccountLoginForm from './components/AccountLoginForm';
import EmailLoginForm from './components/EmailLoginForm';
import { useLogin } from './hooks/useLogin';

const Login: React.FC = () => {
  const formRef = useRef<ProFormInstance>();
  const [loginType, setLoginType] = useState<'account' | 'email'>('account');
  const { loading, captchaData, fetchCaptcha, handleLogin } = useLogin();

  useEffect(() => {
    if (loginType === 'account') {
      fetchCaptcha();
    }
  }, [loginType]);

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
          formRef={formRef}
          backgroundVideoUrl="https://gw.alipayobjects.com/v/huamei_gcee1x/afts/video/jXRBRK_VAwoAAAAAAAAAAAAAK4eUAQBr"
          logo="/favicon.ico"
          title="核心力量"
          subTitle="少儿跑酷品牌数字化管理中心"
          containerStyle={{
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            width: 500,
            borderRadius: 16,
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
            onChange={(activeKey) => {
              setLoginType(activeKey as 'account' | 'email');
              formRef.current?.resetFields([
                'username',
                'password',
                'email',
                'captcha',
              ]);
            }}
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
              onGetCaptcha={async (email: string) => {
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

          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
              还没有账号？请联系管理员尽快注册
            </span>
          </div>
        </LoginFormPage>
      </ConfigProvider>
    </div>
  );
};

export default Login;
