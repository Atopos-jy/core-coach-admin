import { useModel } from '@umijs/max';
import { Form, Input, Modal, Switch } from 'antd';
import React, { useEffect } from 'react';

/**
 * 问答技能编辑弹窗
 *
 * - 弹窗开关、skillId 来自 useModel('skill')
 * - 表单字段：技能名称、工作流ID、权限标识key、是否启用
 * - 完成编辑后通过 onSuccess 回调通知父组件刷新列表
 */
interface QnAEditModalProps {
  onSuccess?: () => void;
}

const QnAEditModal: React.FC<QnAEditModalProps> = ({ onSuccess }) => {
  const skillModel = useModel('skill');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const {
    editModalVisible = false,
    selectedSkillId = null,
    closeModal = () => {},
    fetchSkillDetail = async () => null,
    addSkill = async () => {},
    editSkill = async () => {},
  } = skillModel ?? {};

  const isEdit = selectedSkillId !== null;

  useEffect(() => {
    if (!editModalVisible) return;

    if (isEdit && fetchSkillDetail && selectedSkillId) {
      setLoading(true);
      fetchSkillDetail(selectedSkillId)
        .then((res) => {
          if (res) {
            form.setFieldsValue({
              name: res.name,
              workflowId: res.workflowId,
              code: res.code,
              status: res.status === 1,
            });
          }
        })
        .finally(() => setLoading(false));
    } else {
      form.resetFields();
      form.setFieldsValue({ status: true });
    }
  }, [editModalVisible, selectedSkillId, isEdit]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      const payload = {
        ...values,
        page: 'qna' as const,
        status: values.status ? 1 : 0,
      };

      if (isEdit) {
        await editSkill({ id: selectedSkillId!, ...payload });
      } else {
        await addSkill(payload);
      }

      closeModal();
      onSuccess?.();
    } catch {
      // validateFields 失败时 antd 自动显示校验信息
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={isEdit ? '编辑技能' : '新建技能'}
      open={editModalVisible}
      onOk={handleSubmit}
      onCancel={closeModal}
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
          <Input placeholder="如：view_action_library" />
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

export default QnAEditModal;
