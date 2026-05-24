/**
 * API 权限管理相关 API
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
 * 获取 API 权限列表
 */
export const getApiPermissionList = (params?: ApiPermissionListParams) => {
  return http.get<ApiPermissionListResponse>(
    '/permissions',
    params as Record<string, any>,
  );
};

/**
 * 获取 API 权限详情
 */
export const getApiPermissionDetail = (id: number) => {
  return http.get<ApiPermissionItem>(`/permissions/${id}`);
};

/**
 * 创建 API 权限
 */
export const createApiPermission = (data: CreateApiPermissionParams) => {
  return http.post<void>('/permissions', data);
};

/**
 * 更新 API 权限
 */
export const updateApiPermission = (
  id: number,
  data: UpdateApiPermissionParams,
) => {
  return http.put<void>(`/permissions/${id}`, data);
};

/**
 * 删除 API 权限
 */
export const deleteApiPermission = (id: number) => {
  return http.delete<void>(`/permissions/${id}`);
};

/**
 * 获取 API 权限授权列表（扁平化，用于角色授权勾选）
 */
export const getApiPermissionAuthList = () => {
  return http.get<ApiPermissionAuthItem[]>('/permissions/auth/list');
};
