/**
 * 角色管理 API 服务
 * 提供角色 CRUD、状态管理、权限配置能力
 */

import type { RoleDetailResponse, RoleInfo, RoleListParams } from '@/types';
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
 * 获取角色详情
 * @param {number} id - 角色ID
 * @returns {Promise<RoleDetailResponse>} 角色详情数据
 */
export const getRoleDetail = (id: number) => {
  return http.get<RoleDetailResponse>(`/roles/${id}`);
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
 * 更新角色状态
 * @param {number} id - 角色ID
 * @param {0 | 1} status - 状态：1启用 0禁用
 * @returns {Promise<void>}
 */
export const updateRoleStatus = (id: number, status: 0 | 1) => {
  return http.patch<void>(`/roles/${id}/status`, { status });
};

/**
 * 给角色分配权限
 * @param {number} id - 角色ID
 * @param {number[]} menuIds - 菜单ID数组
 * @param {number[]} permissionIds - API权限ID数组
 * @returns {Promise<void>}
 */
export const assignRolePermissions = (
  id: number,
  menuIds: number[],
  permissionIds: number[],
) => {
  return http.post<void>(`/roles/${id}/auth`, {
    menu_ids: menuIds,
    permission_ids: permissionIds,
  });
};
