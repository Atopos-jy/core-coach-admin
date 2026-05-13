/**
 * 认证相关 API
 */

import type { AdminInfo, DashboardStats, UserInfo } from '@/types';
import { http } from './request';

/**
 * 登录
 */
export const login = (data: {
  username: string;
  password: string;
  captcha: string;
}) => {
  return http.post<{ token: string; userInfo: UserInfo }>('/auth/login', data);
};

/**
 * 获取验证码
 */
export const getCaptcha = () => {
  return http.get<{ image: string; captchaId: string }>('/auth/captcha');
};

/**
 * 获取仪表盘统计数据
 */
export const getDashboardStats = () => {
  return http.get<DashboardStats>('/dashboard/stats');
};

/**
 * 获取管理员列表
 */
export const getAdminList = () => {
  return http.get<AdminInfo[]>('/admin/list');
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
