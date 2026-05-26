import { createFlow } from '@/services/flow';
import { Form, Input, InputNumber, Modal, Switch, message } from 'antd';
import React, { useEffect } from 'react';

interface CreationAddModalProps {
  open: boolean;
  onCancel: () => void;
  onSuccess?: () => void;
}

const CreationAddModal: React.FC<CreationAddModalProps> = ({
  open,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    if (!open) return;
    form.resetFields();
    form.setFieldsValue({ status: true });
  }, [open]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await createFlow({
        description: values.description,
        flow_id: values.flow_id,
        type: 0,
        status: values.status ? 1 : 0,
        image_need: 0,
        step_count: values.step_count,
      });
      message.success('新建成功');
      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="新建创作技能"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={loading}
      width={520}
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="描述"
          name="description"
          rules={[{ required: true, message: '请输入描述' }]}
        >
          <Input placeholder="请输入描述" />
        </Form.Item>

        <Form.Item
          label="工作流ID"
          name="flow_id"
          rules={[{ required: true, message: '请输入工作流ID' }]}
        >
          <Input placeholder="请输入工作流ID" />
        </Form.Item>

        <Form.Item
          label="步骤数"
          name="step_count"
          rules={[{ required: true, message: '请输入步骤数' }]}
        >
          <InputNumber
            min={1}
            max={10}
            placeholder="请输入步骤数"
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item label="是否启用" name="status" valuePropName="checked">
          <div className="flex items-center">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
            <span className="ml-3 text-gray-500 text-sm">
              禁用后该技能将不可使用
            </span>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreationAddModal;
