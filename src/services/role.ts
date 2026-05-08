/**
 * 角色管理相关 API
 */

import type { PageResult, RoleInfo, RoleListParams } from '@/types';
import { http } from './request';

/**
 * 获取角色列表
 */
export const getRoleList = (params: RoleListParams) => {
  return http.get<PageResult<RoleInfo>>('/role/list', { params });
};

/**
 * 创建角色
 */
export const createRole = (data: Partial<RoleInfo>) => {
  return http.post<void>('/role/create', data);
};

/**
 * 更新角色
 */
export const updateRole = (data: Partial<RoleInfo>) => {
  return http.put<void>('/role/update', data);
};

/**
 * 删除角色
 */
export const deleteRole = (id: number) => {
  return http.delete<void>(`/role/${id}`);
};

/**
 * 批量删除角色
 */
export const batchDeleteRole = (ids: number[]) => {
  return http.post<void>('/role/batchDelete', { ids });
};

/**
 * 更新角色状态
 */
export const updateRoleStatus = (data: { id: number; status: number }) => {
  return http.put<void>('/role/updateStatus', data);
};

/**
 * 导出角色
 */
export const exportRole = (params: RoleListParams) => {
  return http.get<Blob>('/role/export', { params, responseType: 'blob' });
};
