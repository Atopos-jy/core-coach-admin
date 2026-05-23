/**
 * 用户相关 API
 */

import type {
  BatchUpdateStatusParams,
  BatchUpdateStatusResponse,
  UpdateUserParams,
  UserDetailResponse,
  UserListParams,
  UserListResponse,
} from '@/types';
import { http } from './request';

/**
 * 获取用户列表（分页）
 */
export const getUserList = (params: UserListParams) => {
  return http.get<UserListResponse>('/admin/users', params);
};

/**
 * 获取用户详情
 */
export const getUserDetail = (id: number) => {
  return http.get<UserDetailResponse>(`/admin/users/${id}`);
};

/**
 * 批量更新用户状态
 */
export const batchUpdateUserStatus = (data: BatchUpdateStatusParams) => {
  return http.post<BatchUpdateStatusResponse>('/admin/users/status', data);
};

/**
 * 删除用户
 */
export const deleteUser = (id: number) => {
  return http.delete<void>(`/admin/users/${id}`);
};

/**
 * 更新用户信息
 */
export const updateUser = (id: number, data: UpdateUserParams) => {
  return http.put<void>(`/admin/users/${id}`, data);
};
