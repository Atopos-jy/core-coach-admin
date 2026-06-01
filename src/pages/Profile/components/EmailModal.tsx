import { sendEmailCode } from '@/services/login';
import {
  Button,
  Form,
  Input,
  message,
  Modal,
  Space,
  Steps,
  Typography,
} from 'antd';
import React, { useEffect, useRef, useState } from 'react';

const { Text } = Typography;

interface EmailModalProps {
  visible: boolean;
  currentEmail: string;
  onCancel: () => void;
  onSuccess: (
    cur_password: string,
    new_email: string,
    old_captcha: string,
    new_captcha: string,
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
  const [currentStep, setCurrentStep] = useState(0);
  const [oldCountdown, setOldCountdown] = useState(0);
  const [newCountdown, setNewCountdown] = useState(0);
  const oldTimerRef = useRef<NodeJS.Timeout | null>(null);
  const newTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (visible) {
      form.resetFields();
      setCurrentStep(0);
      setOldCountdown(0);
      setNewCountdown(0);
    }
    return () => {
      if (oldTimerRef.current) clearInterval(oldTimerRef.current);
      if (newTimerRef.current) clearInterval(newTimerRef.current);
    };
  }, [visible, form]);

  const startCountdown = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    ref: React.MutableRefObject<NodeJS.Timeout | null>,
  ) => {
    setter(60);
    ref.current = setInterval(() => {
      setter((prev) => {
        if (prev <= 1) {
          if (ref.current) clearInterval(ref.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOldCode = async () => {
    try {
      await sendEmailCode(currentEmail, 'reset_email');
      message.success(`验证码已发送至 ${currentEmail}`);
      startCountdown(setOldCountdown, oldTimerRef);
    } catch (error) {
      console.error('发送验证码失败:', error);
    }
  };

  const handleSendNewCode = async () => {
    try {
      const newEmail = form.getFieldValue('new_email')?.trim();
      if (!newEmail) {
        message.warning('请先输入新邮箱');
        return;
      }
      if (newEmail === currentEmail) {
        message.warning('新邮箱不能与当前邮箱相同');
        return;
      }
      await sendEmailCode(newEmail, 'reset_email');
      message.success(`验证码已发送至 ${newEmail}`);
      startCountdown(setNewCountdown, newTimerRef);
    } catch (error) {
      console.error('发送验证码失败:', error);
    }
  };

  const handleNext = async () => {
    try {
      await form.validateFields(['old_captcha', 'cur_password']);
      setCurrentStep(1);
    } catch {
      // validation failed
    }
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields(['new_email', 'new_captcha']);
      const values = form.getFieldsValue();
      setLoading(true);
      await onSuccess(
        values.cur_password,
        values.new_email.trim(),
        values.old_captcha,
        values.new_captcha,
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
    if (oldTimerRef.current) clearInterval(oldTimerRef.current);
    if (newTimerRef.current) clearInterval(newTimerRef.current);
    form.resetFields();
    setCurrentStep(0);
    onCancel();
  };

  return (
    <Modal
      title="修改邮箱"
      open={visible}
      onCancel={handleCancel}
      onOk={currentStep === 0 ? handleNext : handleSubmit}
      confirmLoading={loading}
      okText={currentStep === 0 ? '下一步' : '确定'}
      cancelText="取消"
      destroyOnClose
      width={480}
    >
      <Steps
        current={currentStep}
        size="small"
        style={{ marginBottom: 24 }}
        items={[{ title: '验证旧邮箱' }, { title: '确认新邮箱' }]}
      />
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        {currentStep === 0 && (
          <>
            <Form.Item>
              <Text type="secondary">
                当前邮箱：<Text strong>{currentEmail}</Text>
              </Text>
            </Form.Item>
            <Form.Item
              name="old_captcha"
              label="旧邮箱验证码"
              rules={[{ required: true, message: '请输入旧邮箱验证码' }]}
            >
              <Space.Compact style={{ width: '100%' }}>
                <Input placeholder="请输入验证码" maxLength={6} />
                <Button
                  type="primary"
                  disabled={oldCountdown > 0}
                  onClick={handleSendOldCode}
                >
                  {oldCountdown > 0 ? `${oldCountdown}s` : '发送验证码'}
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
          </>
        )}

        {currentStep === 1 && (
          <>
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
            <Form.Item
              name="new_captcha"
              label="新邮箱验证码"
              rules={[{ required: true, message: '请输入新邮箱验证码' }]}
            >
              <Space.Compact style={{ width: '100%' }}>
                <Input placeholder="请输入验证码" maxLength={6} />
                <Button
                  type="primary"
                  disabled={newCountdown > 0}
                  onClick={handleSendNewCode}
                >
                  {newCountdown > 0 ? `${newCountdown}s` : '发送验证码'}
                </Button>
              </Space.Compact>
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default EmailModal;
