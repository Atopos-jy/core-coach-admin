import type {
  ActionInfo,
  ActionListParams,
  ActionListResponse,
  CreateActionParams,
} from '@/types/action';
import { http } from './request';

/**
 * 上传文件，返回文件 URL
 * @param {File} file - 要上传的文件
 * @returns {Promise<{ file_url: string }>} 文件URL
 */
export const uploadFile = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return http.upload<{ file_url: string }>('/upload', formData);
};

/**
 * 查询动作列表
 * @param {ActionListParams} params - 查询参数
 * @returns {Promise<ActionListResponse>} 动作列表数据
 */
export const getActionList = (params: ActionListParams) => {
  return http.get<ActionListResponse>('/admin/action/list', params);
};

/**
 * 新增动作
 * @param {CreateActionParams} data - 动作参数
 * @returns {Promise<ActionInfo>} 创建的动作信息
 */
export const createAction = (data: CreateActionParams) => {
  return http.post<ActionInfo>('/admin/action', data);
};

/**
 * 删除动作
 * @param {number} id - 动作ID
 * @returns {Promise<void>}
 */
export const deleteAction = (id: number) => {
  return http.delete<void>(`/admin/action/${id}`);
};

/**
 * 修改动作
 * @param {number} id - 动作ID
 * @param {Partial<ActionInfo>} data - 需要更新的字段
 * @returns {Promise<void>}
 */
export const updateAction = (id: number, data: Partial<ActionInfo>) => {
  return http.put<void>(`/admin/action/${id}`, data);
};

/**
 * 修改动作状态
 * @param {number} id - 动作ID
 * @param {0 | 1} status - 状态值
 * @returns {Promise<void>}
 */
export const updateActionStatus = (id: number, status: 0 | 1) => {
  return http.put<void>(`/admin/action/${id}/status`, { status });
};
