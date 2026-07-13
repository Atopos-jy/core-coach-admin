import { useModel } from '@umijs/max';
import { Form, Input, Modal, Switch } from 'antd';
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
  const PINNED_DESCRIPTION = '基础问答';
  const { addFlow, editFlow, fetchFlowDetail } = useModel('skill') ?? {};
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [currentDescription, setCurrentDescription] = useState('');

  const isEdit = flowId !== null;
  const isPinned = currentDescription === PINNED_DESCRIPTION;

  useEffect(() => {
    if (!open) return;

    if (isEdit) {
      setLoading(true);
      fetchFlowDetail?.(flowId)
        .then((res) => {
          setCurrentDescription(res.description);
          form.setFieldsValue({
            description: res.description,
            flow_id: res.flow_id,
            status: res.status === 1,
          });
        })
        .finally(() => setLoading(false));
    } else {
      setCurrentDescription('');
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
        await editFlow?.(flowId, payload);
      } else {
        await addFlow?.(payload);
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
          <Input placeholder="请输入工作流ID" />
        </Form.Item>
        <Form.Item label="是否启用" name="status" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default QnAEditModal;
