import { Form, Input, message, Modal } from 'antd';
import React, { useEffect, useState } from 'react';

interface NicknameModalProps {
  visible: boolean;
  currentNickname: string;
  onCancel: () => void;
  onSuccess: (newNickname: string) => void;
}

const NicknameModal: React.FC<NicknameModalProps> = ({
  visible,
  currentNickname,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({ nickname: currentNickname });
    }
  }, [visible, currentNickname]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const nickname = values.nickname.trim();
      if (nickname === currentNickname) {
        message.info('昵称未作修改');
        onCancel();
        return;
      }
      setLoading(true);
      // mock 保存
      await new Promise((resolve) => {
        setTimeout(resolve, 500);
      });
      message.success('昵称修改成功');
      onSuccess(nickname);
    } catch {
      // 表单校验失败，不处理
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="修改昵称"
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      confirmLoading={loading}
      okText="确定"
      cancelText="取消"
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          name="nickname"
          label="昵称"
          rules={[
            { required: true, message: '请输入昵称' },
            { max: 20, message: '昵称不能超过20个字符' },
          ]}
        >
          <Input placeholder="请输入昵称" maxLength={20} showCount />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default NicknameModal;
