import { LockOutlined, SafetyOutlined, UserOutlined } from '@ant-design/icons';
import { ProFormText } from '@ant-design/pro-components';
import { theme } from 'antd';
import React from 'react';

interface AccountLoginFormProps {
  captchaData: {
    base64: string;
    captcha_id: string;
  } | null;
  onRefreshCaptcha: () => void;
}

const AccountLoginForm: React.FC<AccountLoginFormProps> = ({
  captchaData,
  onRefreshCaptcha,
}) => {
  const { token } = theme.useToken();
  return (
    <>
      <ProFormText
        width="lg"
        name="account"
        fieldProps={{
          size: 'large',
          prefix: <UserOutlined />,
          placeholder: '请输入管理员账号/邮箱',
        }}
        rules={[{ required: true, message: '请输入管理员账号/邮箱' }]}
      />

      <ProFormText.Password
        name="password"
        fieldProps={{
          size: 'large',
          prefix: <LockOutlined />,
          placeholder: '请输入密码',
        }}
        rules={[{ required: true, message: '请输入密码' }]}
      />

      <div style={{ display: 'flex', gap: 12 }}>
        <ProFormText
          name="captcha_code"
          fieldProps={{
            size: 'large',
            prefix: <SafetyOutlined />,
            placeholder: '验证码',
          }}
          rules={[{ required: true, message: '请输入验证码' }]}
        />
        <div
          onClick={onRefreshCaptcha}
          style={{
            height: 40,
            width: 120,
            cursor: 'pointer',
            background: token.colorBgContainer,
            borderRadius: token.borderRadius,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `1px solid ${token.colorBorder}`,
          }}
        >
          {captchaData?.base64 ? (
            <img
              src={captchaData.base64}
              alt="captcha"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <span style={{ color: token.colorTextDescription, fontSize: 12 }}>
              加载中...
            </span>
          )}
        </div>
      </div>
      <ProFormText name="captcha_id" hidden />
    </>
  );
};

export default AccountLoginForm;
