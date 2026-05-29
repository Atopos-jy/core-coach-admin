/**
 * 个人中心 API 服务
 * 提供个人信息管理、消息通知能力
 */

import type {
  AvatarUploadResponse,
  CenterNotificationItem,
  CenterProfile,
  UpdateEmailRequest,
  UpdateEmailResponse,
  UpdateProfileRequest,
} from '@/types';
import { http } from './request';

/**
 * 获取当前管理员信息
 * @returns {Promise<CenterProfile>} 管理员信息
 */
export const getCenterProfile = () => {
  return http.get<CenterProfile>('/admin/center/profile');
};

/**
 * 修改管理员信息（昵称）
 * @param {UpdateProfileRequest} data - 修改参数
 * @returns {Promise<{ id: number; user_name: string }>}
 */
export const updateCenterProfile = (data: UpdateProfileRequest) => {
  return http.put<{ id: number; user_name: string }>(
    '/admin/center/profile',
    data,
  );
};

/**
 * 一键已读消息
 * @param {number[]} ids - 消息id列表
 * @returns {Promise<void>}
 */
export const markAllNotificationsRead = (ids: number[]) => {
  return http.post<void>('/admin/center/notifications/read', { ids });
};

/**
 * 一键清除消息
 * @param {number[]} ids - 消息id列表
 * @returns {Promise<void>}
 */
export const clearAllNotifications = (ids: number[]) => {
  return http.delete<void>('/admin/center/notifications/clear', { ids });
};

/**
 * 上传头像
 * @param {File} file - 头像文件（.jpg、.jpeg、.png、.webp）
 * @returns {Promise<AvatarUploadResponse>} 头像信息
 */
export const uploadAvatar = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return http.upload<AvatarUploadResponse>('/admin/center/avatar', formData);
};

/**
 * 修改邮箱
 * @param {UpdateEmailRequest} data - 邮箱修改参数
 * @returns {Promise<UpdateEmailResponse>}
 */
export const updateEmail = (data: UpdateEmailRequest) => {
  return http.put<UpdateEmailResponse>('/admin/center/email', data);
};

/**
 * 获取个人消息列表
 * @returns {Promise<{ list: CenterNotificationItem[] }>} 消息列表
 */
export const getNotifications = (params?: { page?: number; size?: number }) => {
  return http.get<{ list: CenterNotificationItem[] }>(
    '/admin/center/notifications',
    { page: params?.page ?? 1, size: params?.size ?? 20 },
  );
};
