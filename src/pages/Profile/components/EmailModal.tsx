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
import React, { useEffect, useRef, useState } from 'react';

const { Text } = Typography;

interface EmailModalProps {
  visible: boolean;
  currentEmail: string;
  onCancel: () => void;
  onSuccess: (password: string, newEmail: string) => Promise<void> | void;
}

type Step = 'form' | 'success';

const EmailModal: React.FC<EmailModalProps> = ({
  visible,
  currentEmail,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [step, setStep] = useState<Step>('form');
  const [loading, setLoading] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [countdown, setCountdown] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (visible) {
      form.resetFields();
      setStep('form');
      setSubmittedEmail('');
      setCountdown(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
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

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const email = values.new_email.trim();

      if (email === currentEmail) {
        message.warning('新邮箱不能与当前邮箱相同');
        return;
      }

      setLoading(true);
      await onSuccess(values.cur_password, email);
      setSubmittedEmail(email);
      setStep('success');
      startCountdown();
    } catch {
      // interceptor handles error display
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    try {
      const values = form.getFieldsValue();
      await onSuccess(values.cur_password, values.new_email.trim());
      startCountdown();
      message.success('验证邮件已重新发送');
    } catch {
      // interceptor handles error display
    }
  };

  const handleCancel = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    form.resetFields();
    setStep('form');
    setSubmittedEmail('');
    setCountdown(0);
    onCancel();
  };

  const renderForm = () => (
    <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
      <Form.Item>
        <Text type="secondary">
          当前邮箱：<Text strong>{currentEmail}</Text>
        </Text>
      </Form.Item>
      <Form.Item
        name="cur_password"
        label="当前密码"
        rules={[{ required: true, message: '请输入当前密码' }]}
      >
        <Input.Password placeholder="请输入当前密码" />
      </Form.Item>
      <Form.Item
        name="new_email"
        label="新邮箱"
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
        <Input placeholder="请输入新邮箱" />
      </Form.Item>
    </Form>
  );

  const renderSuccess = () => (
    <Result
      status="success"
      title="验证邮件已发送"
      subTitle={`我们向 ${submittedEmail} 发送了一封确认邮件，请前往收件箱点击链接完成邮箱修改。`}
      extra={
        <Space>
          <Button
            type="primary"
            onClick={() => {
              const domain = submittedEmail.split('@')[1];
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
    return [
      <Button key="cancel" onClick={handleCancel}>
        取消
      </Button>,
      <Button
        key="submit"
        type="primary"
        loading={loading}
        onClick={handleSubmit}
      >
        提交修改
      </Button>,
    ];
  };

  return (
    <Modal
      title={step === 'form' ? '修改邮箱' : '验证邮件已发送'}
      open={visible}
      onCancel={handleCancel}
      footer={getFooter()}
      destroyOnClose
      width={480}
    >
      {step === 'form' && renderForm()}
      {step === 'success' && renderSuccess()}
    </Modal>
  );
};

export default EmailModal;
