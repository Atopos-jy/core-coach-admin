import {
  createGameProperty,
  getGamePropertyDetail,
  updateGameProperty,
} from '@/services/game';
import type { GamePropertyInfo } from '@/types/gameProperty';
import { Form, Input, Modal, Switch, message } from 'antd';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: GamePropertyInfo | null;
  onClose: () => void;
  onSuccess: () => void;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onClose,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!visible) {
      form.resetFields();
      return;
    }

    if (currentRecord) {
      setLoading(true);
      getGamePropertyDetail(currentRecord.id)
        .then((res) => {
          form.setFieldsValue({
            ...res,
            status: res.status === 1,
          });
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      form.setFieldsValue({ status: true });
    }
  }, [visible, currentRecord, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const submitData = {
        ...values,
        status: values.status ? 1 : 0,
      };

      if (currentRecord) {
        await updateGameProperty({ ...submitData, id: currentRecord.id });
        message.success('编辑成功');
      } else {
        await createGameProperty(submitData);
        message.success('新增成功');
      }

      onSuccess();
      onClose();
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={currentRecord ? '编辑游戏类型' : '新增游戏类型'}
      open={visible}
      onOk={handleOk}
      onCancel={onClose}
      confirmLoading={loading}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="类型名称"
          rules={[{ required: true, message: '请输入类型名称' }]}
        >
          <Input placeholder="请输入类型名称" />
        </Form.Item>
        <Form.Item
          name="code"
          label="类型编码"
          rules={[{ required: true, message: '请输入类型编码' }]}
        >
          <Input placeholder="请输入类型编码" />
        </Form.Item>
        <Form.Item name="description" label="描述">
          <Input.TextArea rows={3} placeholder="请输入描述" />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditModal;
