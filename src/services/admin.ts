import type { AdminInfo } from '@/types';
import { http } from './request';

/**
 * 获取管理员列表
 */
export const getAdminList = (params?: {
  current?: number;
  pageSize?: number;
  username?: string;
  role?: string;
  status?: number;
}) => {
  return http.get<{ list: AdminInfo[]; total: number }>('/admin/list', params);
};

/**
 * 创建管理员
 */
export const createAdmin = (data: Partial<AdminInfo>) => {
  return http.post<void>('/admin/create', data);
};

/**
 * 更新管理员
 */
export const updateAdmin = (data: Partial<AdminInfo>) => {
  return http.put<void>('/admin/update', data);
};

/**
 * 删除管理员
 */
export const deleteAdmin = (id: number) => {
  return http.delete<void>(`/admin/${id}`);
};

/**
 * 重置管理员密码
 */
export const resetAdminPassword = (id: number) => {
  return http.post<void>(`/admin/resetPassword/${id}`);
};

/**
 * 获取系统配置
 */
export const getSystemConfig = () => {
  return http.get<Record<string, any>>('/system/config');
};

/**
 * 更新系统配置
 */
export const updateSystemConfig = (data: Record<string, any>) => {
  return http.put<void>('/system/config', data);
};
