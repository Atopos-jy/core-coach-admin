import type {
  AdminInfo,
  AdminListParams,
  AdminListResponse,
  CreateAdminParams,
  UpdateAdminParams,
} from '@/types';
import { http } from './request';

/**
 * 获取管理员列表
 */
export const getAdminList = (params?: AdminListParams) => {
  return http.get<AdminListResponse>('/admin/admins/list', params);
};

/**
 * 获取管理员详情（回显）
 */
export const getAdminDetail = (id: number) => {
  return http.get<AdminInfo>(`/admin/admins/${id}`);
};

/**
 * 创建管理员
 */
export const createAdmin = (data: CreateAdminParams) => {
  return http.post<void>('/admin/admins/0', data);
};

/**
 * 更新管理员
 */
export const updateAdmin = (id: number, data: UpdateAdminParams) => {
  return http.put<void>(`/admin/admins/${id}`, data);
};

/**
 * 删除管理员
 */
export const deleteAdmin = (id: number) => {
  return http.delete<void>(`/admin/admins/${id}`);
};
