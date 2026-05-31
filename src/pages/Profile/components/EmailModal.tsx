import { Form, Input, message, Modal, Typography } from 'antd';
import React, { useEffect, useState } from 'react';

const { Text } = Typography;

interface EmailModalProps {
  visible: boolean;
  currentEmail: string;
  onCancel: () => void;
  onSuccess: (password: string, newEmail: string) => Promise<string | null>;
}

const EmailModal: React.FC<EmailModalProps> = ({
  visible,
  currentEmail,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      form.resetFields();
    }
  }, [visible, form]);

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
      form.resetFields();
      onCancel();
    } catch {
      // interceptor handles error display
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="修改邮箱"
      open={visible}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={handleSubmit}
      confirmLoading={loading}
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
    </Modal>
  );
};

export default EmailModal;
