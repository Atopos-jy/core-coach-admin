/**
 * API 权限全局状态管理
 */

import { getCategoryName } from '@/constants/permissionCategories';
import {
  createApiPermission,
  deleteApiPermission,
  getApiPermissionAuthList,
  getApiPermissionList,
  updateApiPermission,
} from '@/services/apiPermission';
import type {
  ApiPermissionAuthItem,
  ApiPermissionItem,
  ApiPermissionListParams,
  CreateApiPermissionParams,
  UpdateApiPermissionParams,
} from '@/types';
import { message } from 'antd';
import type { DataNode } from 'antd/es/tree';
import { useMemo, useState } from 'react';

export default function useApiPermissionModel() {
  const [permissionList, setPermissionList] = useState<ApiPermissionItem[]>([]);
  const [authList, setAuthList] = useState<ApiPermissionAuthItem[]>([]);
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
   * 获取全部 API 权限列表（用于权限分配弹窗，始终请求最新数据）
   */
  const fetchAllPermissions = async () => {
    setLoading(true);
    try {
      const res = await getApiPermissionList({ page: 1, page_size: 99 });
      const list = res.list || [];
      setPermissionList(list);
      setTotal(res.total || 0);
      return list;
    } catch (error) {
      console.error('获取全部 API 权限失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 按 category 分组的 API 权限树（用于权限分配弹窗）
   */
  const permissionTreeData = useMemo((): DataNode[] => {
    const grouped = permissionList.reduce((acc, perm) => {
      const cat = perm.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(perm);
      return acc;
    }, {} as Record<number, ApiPermissionItem[]>);

    return Object.entries(grouped)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([cat, perms]) => ({
        title: getCategoryName(Number(cat)),
        key: `category-${cat}`,
        children: perms
          .sort((a, b) => a.sort - b.sort)
          .map((perm) => ({
            title: `${perm.permission_name}（${perm.permission_key}）`,
            key: perm.id,
          })),
      }));
  }, [permissionList]);

  /**
   * 获取 API 权限授权列表（用于角色权限分配）
   */
  const fetchAuthList = async () => {
    if (authList.length > 0) {
      return authList;
    }
    setLoading(true);
    try {
      const res = await getApiPermissionAuthList();
      const list = res || [];
      setAuthList(list);
      return list;
    } catch (error) {
      console.error('获取 API 权限授权列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 刷新 API 权限授权列表
   */
  const refreshAuthList = async () => {
    setLoading(true);
    try {
      const res = await getApiPermissionAuthList();
      const list = res || [];
      setAuthList(list);
      return list;
    } catch (error) {
      console.error('刷新 API 权限授权列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 创建 API 权限
   */
  const addPermission = async (data: CreateApiPermissionParams) => {
    await createApiPermission(data);
    await fetchPermissionList();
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
    setPermissionList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item)),
    );
    message.success('API 权限更新成功');
  };

  /**
   * 删除 API 权限
   */
  const removePermission = async (id: number) => {
    await deleteApiPermission(id);
    setPermissionList((prev) => prev.filter((item) => item.id !== id));
    setTotal((prev) => Math.max(0, prev - 1));
    message.success('API 权限删除成功');
  };

  return {
    permissionList,
    permissionTreeData,
    authList,
    total,
    loading,
    fetchPermissionList,
    fetchAllPermissions,
    fetchAuthList,
    refreshAuthList,
    addPermission,
    modifyPermission,
    removePermission,
  };
}
