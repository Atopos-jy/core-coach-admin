import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { ProFormCaptcha, ProFormText } from '@ant-design/pro-components';
import { Form, message } from 'antd';
import React from 'react';

interface EmailLoginFormProps {
  onGetCaptcha: (email: string) => Promise<void>;
}

const EmailLoginForm: React.FC<EmailLoginFormProps> = ({ onGetCaptcha }) => {
  const form = Form.useFormInstance(); // 获取父级 Form 实例

  const handleGetCaptcha = async () => {
    const email = form?.getFieldValue('email');
    if (!email) {
      message.error('请先输入邮箱');
      throw new Error('请先输入邮箱');
    }
    await onGetCaptcha(email);
  };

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
        rules={[{ required: true, message: '请输入验证码' }]}
        onGetCaptcha={handleGetCaptcha}
      />
    </>
  );
};

export default EmailLoginForm;
