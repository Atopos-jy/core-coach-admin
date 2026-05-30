/**
 * API 权限编辑弹窗
 */

import { getCategoryOptions } from '@/constants/permissionCategories';
import {
  createApiPermission,
  updateApiPermission,
} from '@/services/apiPermission';
import type {
  ApiPermissionItem,
  CreateApiPermissionParams,
  UpdateApiPermissionParams,
} from '@/types';
import {
  ModalForm,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { Form, message } from 'antd';
import React, { useEffect } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: ApiPermissionItem | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
}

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

  useEffect(() => {
    if (visible && currentRecord) {
      form.setFieldsValue({
        permission_name: currentRecord.permission_name,
        permission_key: currentRecord.permission_key,
        category: currentRecord.category,
        http_function: currentRecord.http_function,
        http_path: currentRecord.http_path,
        sort: currentRecord.sort,
        status: currentRecord.status === 1,
      });
    } else if (visible) {
      form.resetFields();
    }
  }, [visible, currentRecord, form]);

  const handleSubmit = async (values: any) => {
    try {
      if (isEdit && currentRecord) {
        const updateData: UpdateApiPermissionParams = {
          permission_name: values.permission_name,
          permission_key: values.permission_key,
          category: values.category,
          http_function: values.http_function,
          http_path: values.http_path,
          sort: values.sort,
          status: values.status,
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
          status: values.status ?? 1,
        };
        await createApiPermission(createData);
        message.success('创建成功');
      }
      onSuccess();
      return true;
    } catch (error) {
      // 拦截器统一处理错误提示
      return false;
    }
  };

  return (
    <ModalForm
      title={isEdit ? '编辑 API 权限' : '新增 API 权限'}
      open={visible}
      onOpenChange={onVisibleChange}
      form={form}
      onFinish={handleSubmit}
      width={500}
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
        initialValue={0}
      />
      <ProFormSwitch
        name="status"
        label="状态"
        checkedChildren="启用"
        unCheckedChildren="禁用"
        initialValue={true}
        valuePropName="checked"
        convertValue={(value) => value === 1}
        transform={(value) => (value ? 1 : 0)}
      />
    </ModalForm>
  );
};

export default EditModal;
