/**
 * API 权限全局状态管理
 */

import {
  createApiPermission,
  deleteApiPermission,
  getApiPermissionList,
  updateApiPermission,
} from '@/services/apiPermission';
import type {
  ApiPermissionItem,
  ApiPermissionListParams,
  CreateApiPermissionParams,
  UpdateApiPermissionParams,
} from '@/types';
import { message } from 'antd';
import { useState } from 'react';

export default function useApiPermissionModel() {
  const [permissionList, setPermissionList] = useState<ApiPermissionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  /**
   * 获取 API 权限列表
   */
  const fetchPermissionList = async (params?: ApiPermissionListParams) => {
    setLoading(true);
    try {
      const res = await getApiPermissionList(params);
      setPermissionList(res.list || []);
      setTotal(res.total || 0);
      return { data: res.list || [], total: res.total || 0 };
    } catch (error) {
      console.error('获取 API 权限列表失败', error);
      return { data: [], total: 0 };
    } finally {
      setLoading(false);
    }
  };

  /**
   * 创建 API 权限
   */
  const addPermission = async (data: CreateApiPermissionParams) => {
    await createApiPermission(data);
    message.success('API 权限创建成功');
  };

  /**
   * 更新 API 权限
   */
  const modifyPermission = async (
    id: number,
    data: UpdateApiPermissionParams,
  ) => {
    await updateApiPermission(id, data);
    message.success('API 权限更新成功');
  };

  /**
   * 删除 API 权限
   */
  const removePermission = async (id: number) => {
    await deleteApiPermission(id);
    setPermissionList((prev) => prev.filter((item) => item.id !== id));
    setTotal((prev) => prev - 1);
    message.success('API 权限删除成功');
  };

  return {
    permissionList,
    total,
    loading,
    fetchPermissionList,
    addPermission,
    modifyPermission,
    removePermission,
  };
}
