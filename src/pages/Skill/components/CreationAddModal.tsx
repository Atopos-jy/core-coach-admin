import { createFlow } from '@/services/flow';
import { Button, Form, Input, Modal, Switch, message } from 'antd';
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
  const [stepCount, setStepCount] = React.useState(1);

  useEffect(() => {
    if (!open) return;
    form.resetFields();
    setStepCount(1);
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
      <Form
        form={form}
        layout="vertical"
        initialValues={{ status: true, step_count: 1 }}
      >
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
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button
              onClick={() => {
                if (stepCount > 1) {
                  const newVal = stepCount - 1;
                  setStepCount(newVal);
                  form.setFieldsValue({ step_count: newVal });
                }
              }}
            >
              -
            </Button>
            <span style={{ width: 50, textAlign: 'center', fontSize: 16 }}>
              {stepCount}
            </span>
            <Button
              onClick={() => {
                if (stepCount < 10) {
                  const newVal = stepCount + 1;
                  setStepCount(newVal);
                  form.setFieldsValue({ step_count: newVal });
                }
              }}
            >
              +
            </Button>
          </div>
        </Form.Item>

        <Form.Item label="是否启用" name="status" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
        <div className="text-gray-500 text-sm -mt-3 mb-4">
          禁用后该技能将不可使用
        </div>
      </Form>
    </Modal>
  );
};

export default CreationAddModal;
