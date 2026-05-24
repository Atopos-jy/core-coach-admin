import type {
  ActionInfo,
  ActionListParams,
  ActionListResponse,
  CreateActionParams,
} from '@/types/action';
import { http } from './request';

/**
 * 上传文件，返回文件 URL
 */
export const uploadFile = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return http.upload<{ file_url: string }>('/upload', formData);
};

/**
 * 查询动作列表
 */
export const getActionList = (params: ActionListParams) => {
  return http.get<ActionListResponse>('/admin/action/list', params);
};

/**
 * 新增动作
 */
export const createAction = (data: CreateActionParams) => {
  return http.post<ActionInfo>('/admin/action', data);
};

/**
 * 删除动作
 */
export const deleteAction = (id: number) => {
  return http.delete<void>(`/admin/action/${id}`);
};

/**
 * 修改动作
 */
export const updateAction = (id: number, data: Partial<ActionInfo>) => {
  return http.put<void>(`/admin/action/${id}`, data);
};
