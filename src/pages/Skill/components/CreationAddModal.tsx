import { useModel } from '@umijs/max';
import { Form, Input, InputNumber, Modal, Switch } from 'antd';
import React, { useEffect } from 'react';

interface CreationAddModalProps {
  onSuccess?: () => void;
}

const CreationAddModal: React.FC<CreationAddModalProps> = ({ onSuccess }) => {
  const skillModel = useModel('skill');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const {
    creationModalVisible = false,
    closeCreationModal = () => {},
    addSkill = async () => {},
  } = skillModel ?? {};

  useEffect(() => {
    if (!creationModalVisible) return;
    form.resetFields();
    form.setFieldsValue({ status: true });
  }, [creationModalVisible]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      const stepConfig = Array.from({ length: values.stepCount }, (_, i) => ({
        id: `step_${i + 1}`,
        title: `步骤${i + 1}`,
        fields: [],
        sort: i + 1,
      }));
      await addSkill({
        ...values,
        page: 'creation' as const,
        status: values.status ? 1 : 0,
        stepConfig,
      });
      closeCreationModal();
      onSuccess?.();
    } catch {
      // validateFields 失败时 antd 自动显示校验信息
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="新建创作技能"
      open={creationModalVisible}
      onOk={handleSubmit}
      onCancel={closeCreationModal}
      confirmLoading={loading}
      width={520}
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="技能名称"
          name="name"
          rules={[{ required: true, message: '请输入技能名称' }]}
        >
          <Input placeholder="请输入技能名称" />
        </Form.Item>

        <Form.Item
          label="工作流ID"
          name="workflowId"
          rules={[{ required: true, message: '请输入工作流ID' }]}
        >
          <Input placeholder="请输入工作流ID" />
        </Form.Item>

        <Form.Item
          label="权限标识key"
          name="code"
          rules={[
            { required: true, message: '请输入权限标识key' },
            {
              pattern: /^[a-z_]+$/,
              message: '只能包含小写字母和下划线',
            },
          ]}
        >
          <Input placeholder="如：lesson_plan_guide" />
        </Form.Item>

        <Form.Item
          label="步骤数"
          name="stepCount"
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
