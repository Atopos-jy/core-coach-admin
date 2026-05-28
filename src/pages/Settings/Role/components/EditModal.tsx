/**
 * 角色编辑弹窗（只处理基本信息）
 */

import { createRole, updateRole } from '@/services/role';
import type { RoleInfo } from '@/types';
import {
  ModalForm,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { message } from 'antd';
import React from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: RoleInfo | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onVisibleChange,
  onSuccess,
}) => {
  const isEdit = !!currentRecord;

  return (
    <ModalForm
      title={isEdit ? `编辑角色 - ${currentRecord.name}` : '新增角色'}
      open={visible}
      width={500}
      onOpenChange={(open) => {
        onVisibleChange(open);
      }}
      modalProps={{
        destroyOnClose: true,
      }}
      initialValues={
        currentRecord
          ? {
              name: currentRecord.name,
              role_key: currentRecord.role_key,
              description: currentRecord.description,
              status: currentRecord.status,
            }
          : {
              status: 1,
            }
      }
      onFinish={async (formValues) => {
        try {
          const data = {
            ...formValues,
          };
          if (isEdit && currentRecord) {
            await updateRole(currentRecord.id, data);
            message.success('修改成功');
          } else {
            await createRole(data);
            message.success('新增成功');
          }
          onVisibleChange(false);
          onSuccess();
          return true;
        } catch (error) {
          // 拦截器统一处理错误提示
          return false;
        }
      }}
    >
      <ProFormText
        name="name"
        label="角色名称"
        placeholder="请输入角色名称"
        rules={[{ required: true, message: '请输入角色名称' }]}
      />
      <ProFormText
        name="role_key"
        label="角色标识"
        placeholder="请输入角色标识，如：content_admin"
        rules={[{ required: true, message: '请输入角色标识' }]}
        disabled={isEdit}
      />
      <ProFormTextArea
        name="description"
        label="角色描述"
        placeholder="请输入角色描述"
        fieldProps={{
          rows: 3,
        }}
      />
      <ProFormSwitch
        name="status"
        label="角色状态"
        fieldProps={{
          checkedChildren: '启用',
          unCheckedChildren: '禁用',
        }}
        convertValue={(value) => value === 1}
        transform={(value) => ({ status: value ? 1 : 0 })}
      />
    </ModalForm>
  );
};

export default EditModal;
