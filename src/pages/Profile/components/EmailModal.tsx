import { Button, Form, Input, message, Modal, Space, Typography } from 'antd';
import React, { useEffect, useRef, useState } from 'react';

const { Text } = Typography;

interface EmailModalProps {
  visible: boolean;
  currentEmail: string;
  onCancel: () => void;
  onSuccess: (newEmail: string) => void;
}

const MOCK_CODE = '123456';

const EmailModal: React.FC<EmailModalProps> = ({
  visible,
  currentEmail,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (visible) {
      form.resetFields();
      setCountdown(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [visible]);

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

  const handleSendCode = () => {
    message.success(`验证码已发送至 ${currentEmail}`);
    startCountdown();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (values.code !== MOCK_CODE) {
        message.error('验证码错误');
        return;
      }
      const email = values.email.trim();
      if (email === currentEmail) {
        message.info('新邮箱与当前邮箱相同');
        return;
      }
      setLoading(true);
      await new Promise((resolve) => {
        setTimeout(resolve, 500);
      });
      message.success('邮箱修改成功');
      onSuccess(email);
    } catch {
      // 校验失败
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    form.resetFields();
    setCountdown(0);
    onCancel();
  };

  return (
    <Modal
      title="修改邮箱"
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      okText="确定"
      cancelText="取消"
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item>
          <Text type="secondary">验证码将发送至当前邮箱：{currentEmail}</Text>
        </Form.Item>
        <Form.Item
          name="code"
          label="验证码"
          rules={[{ required: true, message: '请输入验证码' }]}
        >
          <Space.Compact style={{ width: '100%' }}>
            <Input placeholder="请输入验证码" maxLength={6} />
            <Button
              type="primary"
              disabled={countdown > 0}
              onClick={handleSendCode}
            >
              {countdown > 0 ? `${countdown}s` : '发送验证码'}
            </Button>
          </Space.Compact>
        </Form.Item>
        <Form.Item
          name="email"
          label="新邮箱"
          rules={[
            { required: true, message: '请输入新邮箱' },
            { type: 'email', message: '请输入正确的邮箱格式' },
          ]}
        >
          <Input placeholder="请输入新邮箱" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EmailModal;
