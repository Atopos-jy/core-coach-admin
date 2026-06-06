/**
 * API 权限编辑弹窗
 */

import {
  createApiPermission,
  updateApiPermission,
} from '@/services/apiPermission';
import type {
  ApiPermissionItem,
  CreateApiPermissionParams,
  UpdateApiPermissionParams,
} from '@/types';
import { getCategoryOptions } from '@/utils/permissionCategories';
import {
  ModalForm,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { Form, Switch, message } from 'antd';
import React, { useMemo } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: ApiPermissionItem | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
}

type FormValues = Omit<CreateApiPermissionParams, 'status'> & {
  status: boolean;
};

const httpMethods = [
  { label: 'GET', value: 'GET' },
  { label: 'POST', value: 'POST' },
  { label: 'PUT', value: 'PUT' },
  { label: 'DELETE', value: 'DELETE' },
  { label: 'PATCH', value: 'PATCH' },
];

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onVisibleChange,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const isEdit = !!currentRecord;

  const initialValues = useMemo<Partial<FormValues>>(
    () =>
      currentRecord
        ? {
            permission_name: currentRecord.permission_name,
            permission_key: currentRecord.permission_key,
            category: currentRecord.category,
            http_function: currentRecord.http_function,
            http_path: currentRecord.http_path,
            sort: currentRecord.sort,
            status: currentRecord.status === 1,
          }
        : { sort: 0, status: true },
    [currentRecord],
  );

  return (
    <ModalForm<FormValues>
      title={isEdit ? '编辑 API 权限' : '新增 API 权限'}
      open={visible}
      onOpenChange={onVisibleChange}
      form={form}
      initialValues={initialValues}
      onFinish={async (values) => {
        if (isEdit && currentRecord) {
          const updateData: UpdateApiPermissionParams = {
            ...values,
            status: values.status ? 1 : 0,
          };
          await updateApiPermission(currentRecord.id, updateData);
          message.success('更新成功');
        } else {
          const createData: CreateApiPermissionParams = {
            permission_name: values.permission_name,
            permission_key: values.permission_key,
            category: values.category,
            http_function: values.http_function,
            http_path: values.http_path,
            sort: values.sort ?? 0,
            status: values.status ? 1 : 0,
          };
          await createApiPermission(createData);
          message.success('创建成功');
        }
        onSuccess();
        return true;
      }}
      width={500}
      modalProps={{ destroyOnClose: true }}
    >
      <ProFormText
        name="permission_name"
        label="权限名称"
        placeholder="请输入权限名称"
        rules={[{ required: true, message: '请输入权限名称' }]}
      />
      <ProFormText
        name="permission_key"
        label="权限标识"
        placeholder="例如: admin:user:list"
        rules={[{ required: true, message: '请输入权限标识' }]}
        disabled={isEdit}
      />
      <ProFormSelect
        name="category"
        label="所属分组"
        options={getCategoryOptions()}
        rules={[{ required: true, message: '请选择所属分组' }]}
      />
      <ProFormSelect
        name="http_function"
        label="请求方法"
        options={httpMethods}
        rules={[{ required: true, message: '请选择请求方法' }]}
      />
      <ProFormText
        name="http_path"
        label="请求路径"
        placeholder="例如: /api/v1/users"
        rules={[{ required: true, message: '请输入请求路径' }]}
      />
      <ProFormDigit
        name="sort"
        label="排序号"
        min={0}
        fieldProps={{ precision: 0 }}
      />
      <Form.Item name="status" label="状态" valuePropName="checked">
        <Switch checkedChildren="启用" unCheckedChildren="禁用" />
      </Form.Item>
    </ModalForm>
  );
};

export default EditModal;
