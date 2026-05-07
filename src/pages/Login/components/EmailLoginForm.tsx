import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { ProFormCaptcha, ProFormText } from '@ant-design/pro-components';
import { message } from 'antd';
import React from 'react';

interface EmailLoginFormProps {
  onGetCaptcha: (email: string) => Promise<void>;
}

const EmailLoginForm: React.FC<EmailLoginFormProps> = ({ onGetCaptcha }) => {
  return (
    <>
      <ProFormText
        name="email"
        fieldProps={{
          size: 'large',
          prefix: <MailOutlined />,
          placeholder: '请输入邮箱',
        }}
        rules={[
          { required: true, message: '请输入邮箱！' },
          { type: 'email', message: '邮箱格式错误！' },
        ]}
      />
      <ProFormCaptcha
        fieldProps={{
          size: 'large',
          prefix: <LockOutlined />,
        }}
        captchaProps={{
          size: 'large',
        }}
        placeholder={'请输入邮箱验证码'}
        name="captcha"
        rules={[{ required: true, message: '请输入验证码！' }]}
        onGetCaptcha={async (email) => {
          if (!email) {
            message.error('请先输入邮箱');
            throw new Error('请先输入邮箱');
          }
          await onGetCaptcha(email);
        }}
      />
    </>
  );
};

export default EmailLoginForm;
