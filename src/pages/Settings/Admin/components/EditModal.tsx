import { createAdmin, updateAdmin } from '@/services/admin';
import type { AdminInfo, CreateAdminParams, UpdateAdminParams } from '@/types';
import { useModel } from '@umijs/max';
import { Form, Input, Modal, Select, Switch, message } from 'antd';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: AdminInfo | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onVisibleChange,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const { roleList, loading, fetchRoleList } = useModel('role');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [roleOptions, setRoleOptions] = useState<
    { label: string; value: number }[]
  >([]);
  const isEdit = !!currentRecord;

  useEffect(() => {
    if (visible) {
      if (roleList.length > 0) {
        const activeRoles = roleList.filter((role) => role.status === 1);
        setRoleOptions(
          activeRoles.map((role) => ({
            label: role.name,
            value: role.id,
          })),
        );
      } else {
        fetchRoleList().then((list) => {
          const activeRoles = list.filter((role) => role.status === 1);
          setRoleOptions(
            activeRoles.map((role) => ({
              label: role.name,
              value: role.id,
            })),
          );
        });
      }
    }
  }, [visible, roleList, fetchRoleList]);

  useEffect(() => {
    if (visible && currentRecord) {
      form.setFieldsValue({
        account: currentRecord.account,
        username: currentRecord.username,
        email: currentRecord.email,
        role_id: currentRecord.role_id,
        status: currentRecord.status === 1,
      });
    } else if (visible) {
      form.resetFields();
      form.setFieldsValue({ status: true });
    }
  }, [visible, currentRecord, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitLoading(true);

      if (isEdit && currentRecord) {
        const updateData: UpdateAdminParams = {
          account: values.account,
          username: values.username,
          email: values.email,
          role_id: values.role_id,
          status: values.status ? 1 : 0,
        };
        // 如果填写了密码，则更新密码
        if (values.password) {
          updateData.password = values.password;
        }
        await updateAdmin(currentRecord.id, updateData);
        message.success('更新成功');
      } else {
        const createData: CreateAdminParams = {
          account: values.account,
          username: values.username,
          email: values.email,
          role_id: values.role_id,
          password: values.password,
          status: values.status ? 1 : 0,
        };
        await createAdmin(createData);
        message.success('创建成功');
      }

      onVisibleChange(false);
      onSuccess();
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <Modal
      title={isEdit ? '编辑管理员' : '新增管理员'}
      open={visible}
      onOk={handleSubmit}
      onCancel={() => onVisibleChange(false)}
      confirmLoading={submitLoading}
      width={500}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="account"
          label="登录账号"
          rules={[{ required: true, message: '请输入登录账号' }]}
        >
          <Input placeholder="请输入登录账号" disabled={isEdit} />
        </Form.Item>
        <Form.Item
          name="username"
          label="真实姓名"
          rules={[{ required: true, message: '请输入真实姓名' }]}
        >
          <Input placeholder="请输入真实姓名" />
        </Form.Item>
        <Form.Item
          name="email"
          label="邮箱"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '请输入有效的邮箱' },
          ]}
        >
          <Input placeholder="请输入邮箱" />
        </Form.Item>
        <Form.Item
          name="role_id"
          label="分配角色"
          rules={[{ required: true, message: '请选择角色' }]}
        >
          <Select
            placeholder="请选择角色"
            options={roleOptions}
            loading={loading}
            showSearch
            filterOption={(input, option) =>
              (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
            }
          />
        </Form.Item>
        <Form.Item
          name="password"
          label={isEdit ? '新密码（留空表示不修改）' : '登录密码'}
          rules={isEdit ? [] : [{ required: true, message: '请输入登录密码' }]}
        >
          <Input.Password
            placeholder={isEdit ? '留空表示不修改密码' : '请输入登录密码'}
          />
        </Form.Item>
        <Form.Item name="status" label="账号状态" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditModal;
