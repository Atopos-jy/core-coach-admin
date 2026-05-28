import { useModel } from '@umijs/max';
import {
  Button,
  Form,
  Input,
  message,
  Modal,
  Result,
  Space,
  Typography,
} from 'antd';
import React, { useCallback, useEffect, useRef, useState } from 'react';

const { Text } = Typography;

interface EmailModalProps {
  visible: boolean;
  currentEmail: string;
  onCancel: () => void;
  onSuccess: (password: string, newEmail: string) => void;
}

type Step = 'password' | 'email' | 'success';

const EmailModal: React.FC<EmailModalProps> = ({
  visible,
  currentEmail,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [step, setStep] = useState<Step>('password');
  const [loading, setLoading] = useState(false);
  const [emailCheckStatus, setEmailCheckStatus] = useState<
    '' | 'checking' | 'available' | 'taken'
  >('');
  const [countdown, setCountdown] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const { verifyCurrentPassword, checkEmailAvailable } = useModel('admin');

  useEffect(() => {
    if (visible) {
      form.resetFields();
      setStep('password');
      setEmailCheckStatus('');
      setCountdown(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [visible, form]);

  const startCountdown = () => {
    setCountdown(60);
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };
  // Step 1: verify password
  const handleVerifyPassword = async () => {
    try {
      const values = await form.validateFields(['password']);
      setLoading(true);
      const valid = await verifyCurrentPassword(values.password);
      if (valid) {
        setStep('email');
        form.setFieldsValue({ password: values.password });
      } else {
        message.error('当前密码错误，请重试');
      }
    } catch {
      // validation failed
    } finally {
      setLoading(false);
    }
  };

  // Step 2: debounce check email unique
  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const email = e.target.value.trim();
      setEmailCheckStatus('');

      if (debounceRef.current) clearTimeout(debounceRef.current);

      if (!email) return;

      const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
      if (!emailRegex.test(email)) return;

      if (email === currentEmail) return;

      setEmailCheckStatus('checking');
      debounceRef.current = setTimeout(async () => {
        const available = await checkEmailAvailable(email);
        setEmailCheckStatus(available ? 'available' : 'taken');
      }, 500);
    },
    [currentEmail, checkEmailAvailable],
  );

  // Step 2: submit
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields(['email']);
      const email = values.email.trim();

      if (email === currentEmail) {
        message.warning('新邮箱不能与当前邮箱相同');
        return;
      }

      if (emailCheckStatus === 'taken') {
        message.warning('该邮箱已被其他账号绑定');
        return;
      }

      setLoading(true);
      onSuccess(values.password, email);
      setStep('success');
      startCountdown();
    } catch {
      // validation failed
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    try {
      const values = form.getFieldsValue();
      onSuccess(values.password, values.email.trim());
      startCountdown();
      message.success('验证邮件已重新发送');
    } catch {
      // ignore
    }
  };

  const handleCancel = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    form.resetFields();
    setStep('password');
    setEmailCheckStatus('');
    setCountdown(0);
    onCancel();
  };

  const getTitle = () => {
    switch (step) {
      case 'password':
        return '身份验证';
      case 'email':
        return '修改邮箱';
      case 'success':
        return '验证邮件已发送';
    }
  };

  const emailHelp = () => {
    if (emailCheckStatus === 'checking') return '正在检查邮箱...';
    if (emailCheckStatus === 'taken') return '该邮箱已被其他账号绑定';
    if (emailCheckStatus === 'available') return '邮箱可用';
    return undefined;
  };

  const emailValidateStatus = () => {
    if (emailCheckStatus === 'checking') return 'validating' as const;
    if (emailCheckStatus === 'taken') return 'error' as const;
    if (emailCheckStatus === 'available') return 'success' as const;
    return undefined;
  };

  const renderStepPassword = () => (
    <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
      <Form.Item>
        <Text type="secondary">为了账号安全，请先验证当前密码</Text>
      </Form.Item>
      <Form.Item
        name="password"
        label="当前密码"
        rules={[{ required: true, message: '请输入当前密码' }]}
      >
        <Input.Password placeholder="请输入当前密码" />
      </Form.Item>
    </Form>
  );

  const renderStepEmail = () => (
    <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
      <Form.Item>
        <Text type="secondary">
          当前邮箱：<Text strong>{currentEmail}</Text>
        </Text>
      </Form.Item>
      <Form.Item
        name="email"
        label="新邮箱"
        validateStatus={emailValidateStatus()}
        help={emailHelp()}
        rules={[
          { required: true, message: '请输入新邮箱' },
          { type: 'email', message: '请输入正确的邮箱格式' },
          {
            validator: (_, value) => {
              if (value && value.trim() === currentEmail) {
                return Promise.reject('新邮箱不能与当前邮箱相同');
              }
              return Promise.resolve();
            },
          },
        ]}
      >
        <Input placeholder="请输入新邮箱" onChange={handleEmailChange} />
      </Form.Item>
    </Form>
  );

  const renderStepSuccess = () => (
    <Result
      status="success"
      title="验证邮件已发送"
      subTitle={`我们向 ${form.getFieldValue(
        'email',
      )} 发送了一封确认邮件，请前往收件箱点击链接完成邮箱修改。`}
      extra={
        <Space>
          <Button
            type="primary"
            onClick={() => {
              const email = form.getFieldValue('email') as string;
              const domain = email.split('@')[1];
              window.open(`https://mail.${domain}`, '_blank');
            }}
          >
            去邮箱
          </Button>
          <Button disabled={countdown > 0} onClick={handleResend}>
            {countdown > 0 ? `重新发送 (${countdown}s)` : '重新发送'}
          </Button>
        </Space>
      }
    />
  );

  const getFooter = () => {
    if (step === 'success') {
      return [
        <Button key="close" onClick={handleCancel}>
          关闭
        </Button>,
      ];
    }
    if (step === 'password') {
      return [
        <Button key="cancel" onClick={handleCancel}>
          取消
        </Button>,
        <Button
          key="next"
          type="primary"
          loading={loading}
          onClick={handleVerifyPassword}
        >
          下一步
        </Button>,
      ];
    }
    return [
      <Button key="back" onClick={() => setStep('password')}>
        上一步
      </Button>,
      <Button key="cancel" onClick={handleCancel}>
        取消
      </Button>,
      <Button
        key="submit"
        type="primary"
        loading={loading}
        disabled={emailCheckStatus === 'taken'}
        onClick={handleSubmit}
      >
        提交修改
      </Button>,
    ];
  };

  return (
    <Modal
      title={getTitle()}
      open={visible}
      onCancel={handleCancel}
      footer={getFooter()}
      destroyOnClose
      width={480}
    >
      {step === 'password' && renderStepPassword()}
      {step === 'email' && renderStepEmail()}
      {step === 'success' && renderStepSuccess()}
    </Modal>
  );
};

export default EmailModal;
