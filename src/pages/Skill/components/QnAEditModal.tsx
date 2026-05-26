import { createFlow, getFlowDetail, updateFlow } from '@/services/flow';
import { Form, Input, Modal, Switch, message } from 'antd';
import React, { useEffect, useState } from 'react';

interface QnAEditModalProps {
  open: boolean;
  flowId: number | null;
  onCancel: () => void;
  onSuccess?: () => void;
}

const QnAEditModal: React.FC<QnAEditModalProps> = ({
  open,
  flowId,
  onCancel,
  onSuccess,
}) => {
  const PINNED_FLOW_ID = '7639722909792419886';
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [currentFlowId, setCurrentFlowId] = useState('');

  const isEdit = flowId !== null;
  const isPinned = currentFlowId === PINNED_FLOW_ID;

  useEffect(() => {
    if (!open) return;

    if (isEdit) {
      setLoading(true);
      getFlowDetail(flowId)
        .then((res) => {
          setCurrentFlowId(res.flow_id);
          form.setFieldsValue({
            description: res.description,
            flow_id: res.flow_id,
            status: res.status === 1,
          });
        })
        .finally(() => setLoading(false));
    } else {
      setCurrentFlowId('');
      form.resetFields();
      form.setFieldsValue({ status: true });
    }
  }, [open, flowId]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      const payload = {
        description: values.description,
        flow_id: values.flow_id,
        type: 1,
        status: values.status ? 1 : 0,
        image_need: 0,
        step_count: 0,
      };
      if (isEdit) {
        await updateFlow(flowId, payload);
        message.success('编辑成功');
      } else {
        await createFlow(payload);
        message.success('新建成功');
      }
      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={isEdit ? '编辑技能' : '新建技能'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={loading}
      width={520}
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item label="技能名称" name="description">
          <Input disabled={isPinned} placeholder="请输入技能名称" />
        </Form.Item>
        <Form.Item
          label="工作流ID"
          name="flow_id"
          rules={isEdit ? [] : [{ required: true, message: '请输入工作流ID' }]}
        >
          <Input disabled={isPinned} placeholder="请输入工作流ID" />
        </Form.Item>
        <Form.Item label="是否启用" name="status" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default QnAEditModal;
