import { createAdmin, updateAdmin } from '@/services/admin';
import type { AdminInfo } from '@/types';
import type { ActionType } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { message } from 'antd';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: AdminInfo | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
  actionRef: React.MutableRefObject<ActionType | undefined>;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onVisibleChange,
  onSuccess,
  actionRef,
}) => {
  const { roleList, loading, fetchRoleList, getActiveRoles } = useModel('role');
  const [roleOptions, setRoleOptions] = useState<
    { label: string; value: string }[]
  >([]);

  // 加载角色数据
  useEffect(() => {
    if (visible) {
      if (roleList.length > 0) {
        // 使用缓存的角色数据
        const activeRoles = getActiveRoles();
        const options = activeRoles.map((role) => ({
          label: role.name,
          value: role.code,
        }));
        setRoleOptions(options);
      } else {
        // 加载角色数据
        fetchRoleList().then((list) => {
          const activeRoles = list.filter((role) => role.status === 1);
          const options = activeRoles.map((role) => ({
            label: role.name,
            value: role.code,
          }));
          setRoleOptions(options);
        });
      }
    }
  }, [visible, roleList, fetchRoleList, getActiveRoles]);

  return (
    <ModalForm
      title={currentRecord ? '编辑管理员' : '新增系统管理员'}
      open={visible}
      onOpenChange={(open) => {
        onVisibleChange(open);
      }}
      modalProps={{
        destroyOnClose: true,
      }}
      initialValues={
        currentRecord
          ? {
              username: currentRecord.username,
              real_name: currentRecord.real_name,
              email: currentRecord.email,
              role_id: currentRecord.role_id,
              status: currentRecord.status,
            }
          : {
              status: 1,
            }
      }
      onFinish={async (formValues) => {
        try {
          if (currentRecord) {
            await updateAdmin({ ...formValues, id: currentRecord.id });
            message.success('修改成功');
          } else {
            await createAdmin(formValues);
            message.success('新增成功');
          }
          onVisibleChange(false);
          actionRef.current?.reload();
          onSuccess();
          return true;
        } catch (error) {
          message.error(currentRecord ? '修改失败' : '新增失败');
          return false;
        }
      }}
    >
      <ProFormText
        name="username"
        label="登录账号"
        placeholder="请输入登录账号"
        rules={[{ required: true, message: '请输入登录账号' }]}
        disabled={!!currentRecord}
      />
      <ProFormText
        name="real_name"
        label="管理员姓名"
        placeholder="请输入真实姓名"
        rules={[{ required: true, message: '请输入真实姓名' }]}
      />
      <ProFormText
        name="email"
        label="邮箱"
        placeholder="请输入邮箱"
        rules={[
          { required: true, message: '请输入邮箱' },
          {
            pattern: /^(1[3-9]\d{9}|[\w.-]+@[\w.-]+\.\w+)$/,
            message: '请输入有效的邮箱',
          },
        ]}
      />
      <ProFormSelect
        name="role_id"
        label="分配角色"
        placeholder="请选择角色"
        rules={[{ required: true, message: '请选择角色' }]}
        options={roleOptions}
        fieldProps={{
          loading,
          showSearch: true,
          filterOption: (input, option) =>
            (option?.label ?? '').toLowerCase().includes(input.toLowerCase()),
        }}
      />
      {!currentRecord && (
        <ProFormText.Password
          name="password"
          label="登录密码"
          placeholder="请输入登录密码"
          rules={[{ required: true, message: '请输入登录密码' }]}
        />
      )}
      <ProFormSwitch
        name="status"
        label="账号状态"
        fieldProps={{
          checkedChildren: '开启',
          unCheckedChildren: '关闭',
        }}
        convertValue={(value) => value === 1}
        transform={(value) => ({ status: value ? 1 : 0 })}
      />
    </ModalForm>
  );
};

export default EditModal;
