import { sendEmailCode } from '@/services/login';
import { Button, Form, Input, message, Modal, Space, Typography } from 'antd';
import React, { useEffect, useRef, useState } from 'react';

const { Text } = Typography;

interface EmailModalProps {
  visible: boolean;
  currentEmail: string;
  onCancel: () => void;
  onSuccess: (
    cur_password: string,
    new_email: string,
    captcha: string,
  ) => Promise<void>;
}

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

  const handleSendCode = async () => {
    try {
      await sendEmailCode(currentEmail, 'reset_email');
      message.success(`验证码已发送至 ${currentEmail}`);
      startCountdown();
    } catch (error) {
      console.error('发送验证码失败:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      const values = form.getFieldsValue();
      setLoading(true);
      await onSuccess(
        values.cur_password,
        values.new_email.trim(),
        values.captcha,
      );
      form.resetFields();
      onCancel();
    } catch {
      // interceptor handles error display
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title="修改邮箱"
      open={visible}
      onCancel={handleCancel}
      onOk={handleSubmit}
      confirmLoading={loading}
      okText="确定"
      cancelText="取消"
      destroyOnClose
      width={480}
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item>
          <Text type="secondary">
            当前邮箱：<Text strong>{currentEmail}</Text>
          </Text>
        </Form.Item>
        <Form.Item
          name="captcha"
          label="邮箱验证码"
          rules={[{ required: true, message: '请输入邮箱验证码' }]}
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
      <Text type="secondary" style={{ fontSize: 12 }}>
        提交后将向新邮箱发送确认链接，请点击链接完成邮箱变更。
      </Text>
    </Modal>
  );
};

export default EmailModal;
