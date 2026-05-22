import bgImage from '@/assets/images/images.png';
import {
  loginComponentToken,
  loginDarkToken,
  PRIMARY_COLOR,
} from '@/config/theme';
import { forgotPassword, sendEmailCode } from '@/services/login';
import type { ForgotPasswordParams } from '@/types';
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  LockOutlined,
  MailOutlined,
} from '@ant-design/icons';
import {
  LoginFormPage,
  ProFormCaptcha,
  ProFormText,
  type ProFormInstance,
} from '@ant-design/pro-components';
import { ConfigProvider, message, theme } from 'antd';
import React, { useRef, useState } from 'react';
import styles from '../index.module.less';

interface ForgotPasswordFormValues {
  email: string;
  captcha: string;
  new_password: string;
  confirmPassword: string;
}

interface ForgotPasswordProps {
  onBack?: () => void;
}

/**
 * 忘记密码页面
 */
const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBack }) => {
  const formRef = useRef<ProFormInstance>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      setLoading(true);

      // 验证两次密码是否一致
      if (values.new_password !== values.confirmPassword) {
        message.error('两次输入的密码不一致');
        return;
      }

      // 调用重置密码 API
      const params: ForgotPasswordParams = {
        email: values.email,
        captcha: values.captcha,
        new_password: values.new_password,
      };

      await forgotPassword(params);
      message.success('密码重置成功，请重新登录');

      // 返回登录页面
      onBack?.();
    } catch (error) {
      // 错误已在 request.ts 中统一处理
      console.error('重置密码失败:', error);
    } finally {
      setLoading(false);
    }
  };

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
          containerStyle={{
            backgroundColor: 'rgba(20, 19, 19, 0.65)',
            backdropFilter: 'blur(4px)',
            width: 500,
            borderRadius: 16,
          }}
          onFinish={handleSubmit}
          submitter={{
            searchConfig: {
              submitText: '重置密码',
            },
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
        >
          {/* 邮箱输入框 */}
          <ProFormText
            name="email"
            fieldProps={{
              size: 'large',
              prefix: <MailOutlined />,
              placeholder: '请输入邮箱',
              className: 'w-full',
            }}
            rules={[
              { required: true, message: '请输入邮箱！' },
              { type: 'email', message: '邮箱格式错误！' },
            ]}
          />

          {/* 邮箱验证码 */}
          <ProFormCaptcha
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
              className: 'w-full',
            }}
            captchaProps={{
              size: 'large',
            }}
            placeholder="请输入邮箱验证码"
            name="captcha"
            rules={[{ required: true, message: '请输入验证码' }]}
            onGetCaptcha={async () => {
              const email = formRef.current?.getFieldValue('email');
              if (!email) {
                message.error('请先输入邮箱');
                throw new Error('请先输入邮箱');
              }
              await sendEmailCode(email, 'reset_password');
              message.success('验证码已发送至邮箱');
            }}
          />

          {/* 新密码输入框 */}
          <ProFormText.Password
            name="new_password"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
              placeholder: '请输入新密码',
              className: 'w-full',
              iconRender: (visible) =>
                visible ? <EyeOutlined /> : <EyeInvisibleOutlined />,
            }}
            rules={[
              { required: true, message: '请输入新密码！' },
              {
                min: 6,
                message: '密码长度不能少于 6 位！',
              },
              {
                pattern: /^(?=.*[a-zA-Z])(?=.*\d)/,
                message: '密码必须包含字母和数字！',
              },
            ]}
          />

          {/* 确认密码输入框 */}
          <ProFormText.Password
            name="confirmPassword"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
              placeholder: '请确认新密码',
              className: 'w-full',
              iconRender: (visible) =>
                visible ? <EyeOutlined /> : <EyeInvisibleOutlined />,
            }}
            rules={[
              { required: true, message: '请确认新密码！' },
              {
                min: 6,
                message: '密码长度不能少于 6 位！',
              },
            ]}
          />
        </LoginFormPage>
      </ConfigProvider>
    </div>
  );
};
export default ForgotPassword;
