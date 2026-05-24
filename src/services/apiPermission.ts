/**
 * API 权限管理 API 服务
 * 提供 API 权限 CRUD、授权列表查询能力
 */

import type {
  ApiPermissionAuthItem,
  ApiPermissionItem,
  ApiPermissionListParams,
  ApiPermissionListResponse,
  CreateApiPermissionParams,
  UpdateApiPermissionParams,
} from '@/types';
import { http } from './request';

/**
 * 获取 API 权限列表（分页）
 * @param {ApiPermissionListParams} [params] - 查询参数
 * @returns {Promise<ApiPermissionListResponse>} 权限列表数据
 */
export const getApiPermissionList = (params?: ApiPermissionListParams) => {
  return http.get<ApiPermissionListResponse>('/permissions', params);
};

/**
 * 获取 API 权限详情
 * @param {number} id - 权限ID
 * @returns {Promise<ApiPermissionItem>} 权限详情
 */
export const getApiPermissionDetail = (id: number) => {
  return http.get<ApiPermissionItem>(`/permissions/${id}`);
};

/**
 * 创建 API 权限
 * @param {CreateApiPermissionParams} data - 权限参数
 * @returns {Promise<void>}
 */
export const createApiPermission = (data: CreateApiPermissionParams) => {
  return http.post<void>('/permissions', data);
};

/**
 * 更新 API 权限
 * @param {number} id - 权限ID
 * @param {UpdateApiPermissionParams} data - 需要更新的字段（部分更新）
 * @returns {Promise<void>}
 */
export const updateApiPermission = (
  id: number,
  data: UpdateApiPermissionParams,
) => {
  return http.put<void>(`/permissions/${id}`, data);
};

/**
 * 删除 API 权限
 * @param {number} id - 权限ID
 * @returns {Promise<void>}
 */
export const deleteApiPermission = (id: number) => {
  return http.delete<void>(`/permissions/${id}`);
};

/**
 * 获取 API 权限授权列表（扁平化）
 * @description 返回所有启用状态的权限项，用于角色权限分配弹窗的勾选列表
 * @returns {Promise<ApiPermissionAuthItem[]>} 扁平化的权限列表
 */
export const getApiPermissionAuthList = () => {
  return http.get<ApiPermissionAuthItem[]>('/permissions/auth/list');
};
