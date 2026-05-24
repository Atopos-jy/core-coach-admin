/**
 * 角色管理相关 API
 */

import type {
  RoleInfo,
  RoleListParams,
  RolePermissionConfig,
  RolePermissionResponse,
} from '@/types';
import { http } from './request';

/**
 * 获取角色列表
 */
export const getRoleList = (params?: RoleListParams) => {
  return http.get<{ list: RoleInfo[]; total: number }>('/roles/list', params);
};

/**
 * 创建角色
 */
export const createRole = (data: Partial<RoleInfo>) => {
  return http.post<void>('/roles', data);
};

/**
 * 更新角色
 */
export const updateRole = (id: number, data: Partial<RoleInfo>) => {
  return http.put<void>(`/roles/${id}`, data);
};

/**
 * 删除角色
 */
export const deleteRole = (id: number) => {
  return http.delete<void>(`/roles/${id}`);
};

/**
 * 批量删除角色
 */
export const batchDeleteRole = (ids: number[]) => {
  return http.post<void>('/roles/batch-delete', { ids });
};

/**
 * 更新角色状态
 */
export const updateRoleStatus = (id: number, status: number) => {
  return http.put<void>(`/roles/${id}/status`, { status });
};

/**
 * 获取角色权限配置
 */
export const getRolePermissions = (id: number) => {
  return http.get<RolePermissionResponse>(`/roles/${id}/permissions`);
};

/**
 * 保存角色权限配置
 */
export const saveRolePermissions = (id: number, data: RolePermissionConfig) => {
  return http.put<void>(`/roles/${id}/permissions`, data);
};
