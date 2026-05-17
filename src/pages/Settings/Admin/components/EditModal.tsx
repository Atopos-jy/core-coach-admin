import { createAdmin, updateAdmin } from '@/services/admin';
import type { AdminInfo } from '@/types';
import type { ActionType } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { message } from 'antd';
import React from 'react';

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
  return (
    <ModalForm
      title={currentRecord ? '编辑管理员' : '新增系统管理员'}
      open={visible}
      onOpenChange={(open) => {
        onVisibleChange(open);
      }}
      initialValues={currentRecord ?? { status: 1 }}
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
        name="realName"
        label="管理员姓名"
        placeholder="请输入真实姓名"
        rules={[{ required: true, message: '请输入真实姓名' }]}
      />
      <ProFormText
        name="email"
        label="邮箱/手机号"
        placeholder="请输入手机号"
        rules={[
          { required: true, message: '请输入邮箱或手机号' },
          {
            pattern: /^(1[3-9]\d{9}|[\w.-]+@[\w.-]+\.\w+)$/,
            message: '请输入有效的邮箱或手机号',
          },
        ]}
      />
      <ProFormSelect
        name="role"
        label="分配角色"
        placeholder="请选择角色"
        rules={[{ required: true, message: '请选择角色' }]}
        options={[
          { label: '系统管理员', value: 'super' },
          { label: '内容管理员', value: 'normal' },
          { label: '运营管理员', value: 'operation' },
          { label: '财务管理员', value: 'finance' },
        ]}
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
