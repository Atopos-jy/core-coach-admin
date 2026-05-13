/**
 * 用户相关 API
 */

import type { CoachListParams, CoachListResponse, UserInfo } from '@/types';
import { http } from './request';

/**
 * 获取教练列表
 */
export const getCoachList = (params: CoachListParams) => {
  return http.get<CoachListResponse>('/coach/list', params);
};

/**
 * 获取教练详情
 */
export const getCoachDetail = (id: number) => {
  return http.get<UserInfo>(`/coach/${id}`);
};

/**
 * 更新教练等级
 */
export const updateCoachLevel = (data: { id: number; levelId: number }) => {
  return http.post<void>('/coach/updateLevel', data);
};

/**
 * 批量更新教练等级
 */
export const batchUpdateCoachLevel = (data: {
  ids: number[];
  levelId: number;
}) => {
  return http.post<void>('/coach/batchUpdateLevel', data);
};

/**
 * 更新用户状态
 * 注意：禁用用户后，小程序侧会直接拦截功能入口
 */
export const updateUserStatus = (id: number, status: number) => {
  return http.post<void>('/coach/updateStatus', { id, status });
};

/**
 * 批量更新教练状态
 */
export const batchUpdateCoachStatus = (data: {
  ids: number[];
  status: number;
}) => {
  return http.post<void>('/coach/batchUpdateStatus', data);
};

/**
 * 更新教练信息
 */
export const updateCoachInfo = (data: Partial<UserInfo>) => {
  return http.put<void>('/coach/update', data);
};

/**
 * 删除用户
 */
export const deleteUser = (id: number) => {
  return http.delete<void>(`/coach/${id}`);
};

/**
 * 更新个人信息
 */
export const updateUserInfo = (data: any) => {
  return http.put<void>('/user/profile', data);
};

/**
 * 修改密码
 */
export const updatePassword = (data: any) => {
  return http.post<void>('/user/update-password', data);
};

/**
 * 导出教练列表
 */
export const exportCoachList = (params: CoachListParams, filename?: string) => {
  return http.download('/coach/export', params, filename);
};
