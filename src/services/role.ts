/**
 * 角色管理 API 服务
 * 提供角色 CRUD、状态管理、权限配置能力
 */

import type {
  RoleInfo,
  RoleListParams,
  RolePermissionConfig,
  RolePermissionResponse,
} from '@/types';
import { http } from './request';

/**
 * 获取角色列表（分页）
 * @param {RoleListParams} [params] - 查询参数
 * @returns {Promise<{ list: RoleInfo[]; total: number }>} 角色列表数据
 */
export const getRoleList = (params?: RoleListParams) => {
  return http.get<{ list: RoleInfo[]; total: number }>('/roles/list', params);
};

/**
 * 创建角色
 * @param {Partial<RoleInfo>} data - 角色参数
 * @returns {Promise<void>}
 */
export const createRole = (data: Partial<RoleInfo>) => {
  return http.post<void>('/roles', data);
};

/**
 * 更新角色
 * @param {number} id - 角色ID
 * @param {Partial<RoleInfo>} data - 需要更新的字段（部分更新）
 * @returns {Promise<void>}
 */
export const updateRole = (id: number, data: Partial<RoleInfo>) => {
  return http.put<void>(`/roles/${id}`, data);
};

/**
 * 删除角色
 * @param {number} id - 角色ID
 * @returns {Promise<void>}
 */
export const deleteRole = (id: number) => {
  return http.delete<void>(`/roles/${id}`);
};

/**
 * 批量删除角色
 * @param {number[]} ids - 角色ID数组
 * @returns {Promise<void>}
 */
export const batchDeleteRole = (ids: number[]) => {
  return http.post<void>('/roles/batch-delete', { ids });
};

/**
 * 更新角色启用/禁用状态
 * @param {number} id - 角色ID
 * @param {number} status - 状态值（0=禁用 1=启用）
 * @returns {Promise<void>}
 */
export const updateRoleStatus = (id: number, status: number) => {
  return http.put<void>(`/roles/${id}/status`, { status });
};

/**
 * 获取角色权限配置
 * @description 返回角色关联的菜单权限ID列表和API权限ID列表
 * @param {number} id - 角色ID
 * @returns {Promise<RolePermissionResponse>} 权限配置
 */
export const getRolePermissions = (id: number) => {
  return http.get<RolePermissionResponse>(`/roles/${id}/permissions`);
};

/**
 * 保存角色权限配置
 * @param {number} id - 角色ID
 * @param {RolePermissionConfig} data - 权限配置
 * @returns {Promise<void>}
 */
export const saveRolePermissions = (id: number, data: RolePermissionConfig) => {
  return http.put<void>(`/roles/${id}/permissions`, data);
};
