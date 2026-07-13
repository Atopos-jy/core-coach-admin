/**
 * 管理员管理 API 服务
 * 提供管理员 CRUD 能力
 */

import type {
  AdminListParams,
  AdminListResponse,
  CreateAdminParams,
  UpdateAdminParams,
} from '@/types';
import { http } from './request';

/**
 * 获取管理员列表（分页）
 * @param {AdminListParams} [params] - 查询参数
 * @returns {Promise<AdminListResponse>} 管理员列表数据
 */
export const getAdminList = (params?: AdminListParams) => {
  return http.get<AdminListResponse>('/admin/admins/list', params);
};

/**
 * 创建管理员
 * @param {CreateAdminParams} data - 管理员参数
 * @returns {Promise<void>}
 */
export const createAdmin = (data: CreateAdminParams) => {
  return http.post<void>('/admin/admins', data);
};

/**
 * 更新管理员
 * @param {number} id - 管理员ID
 * @param {UpdateAdminParams} data - 需要更新的字段
 * @returns {Promise<void>}
 */
export const updateAdmin = (id: number, data: UpdateAdminParams) => {
  return http.put<void>(`/admin/admins/${id}`, data);
};

/**
 * 删除管理员
 * @param {number} id - 管理员ID
 * @returns {Promise<void>}
 */
export const deleteAdmin = (id: number) => {
  return http.delete<void>(`/admin/admins/${id}`);
};

/**
 * 更新管理员状态
 * @param {number} id - 管理员ID
 * @param {number} status - 状态：1启用 0禁用
 * @returns {Promise<void>}
 */
export const updateAdminStatus = (id: number, status: 0 | 1) => {
  return http.patch<void>(`/admin/admins/${id}/status`, { status });
};
