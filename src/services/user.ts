/**
 * 用户管理 API 服务
 * 提供用户列表查询、详情查看、状态管理、信息编辑能力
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
 * @param {UserListParams} params - 查询参数
 * @returns {Promise<UserListResponse>} 用户列表数据
 */
export const getUserList = (params: UserListParams) => {
  return http.get<UserListResponse>('/admin/users', params);
};

/**
 * 获取用户详情
 * @param {number} id - 用户ID
 * @returns {Promise<UserDetailResponse>} 用户详情（含操作日志）
 */
export const getUserDetail = (id: number) => {
  return http.get<UserDetailResponse>(`/admin/users/${id}`);
};

/**
 * 批量更新用户状态
 * @param {BatchUpdateStatusParams} data - 批量操作参数
 * @returns {Promise<BatchUpdateStatusResponse>} 操作结果
 */
export const batchUpdateUserStatus = (data: BatchUpdateStatusParams) => {
  return http.post<BatchUpdateStatusResponse>('/admin/users/status', data);
};

/**
 * 删除用户
 * @param {number} id - 用户ID
 * @returns {Promise<void>}
 */
export const deleteUser = (id: number) => {
  return http.delete<void>(`/admin/users/${id}`);
};

/**
 * 更新用户信息
 * @param {number} id - 用户ID
 * @param {UpdateUserParams} data - 更新字段
 * @returns {Promise<void>}
 */
export const updateUser = (id: number, data: UpdateUserParams) => {
  return http.put<void>(`/admin/users/${id}`, data);
};
