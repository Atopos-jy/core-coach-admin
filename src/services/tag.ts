import type {
  CreateTagParams,
  CreateTagResponse,
  EditTagParams,
  EditTagResponse,
  TagParams,
  TagResponse,
  TransferTagParams,
  TransferTagResponse,
  UpdateTagResponse,
} from '@/types';
import { http } from './request';

/** 获取标签列表 */
export const getTagList = (params: TagParams) => {
  return http.get<TagResponse>('/tags/list', params);
};

/** 创建标签 */
export const createTag = (data: CreateTagParams) => {
  return http.post<CreateTagResponse>('/tags/tag', data);
};

/** 编辑标签 */
export const editTag = (code: string, data: EditTagParams) => {
  return http.put<EditTagResponse>(`/tags/${code}`, data);
};

/** 更新标签状态 */
export const updateTagStatus = (code: string, data: { status: number }) => {
  return http.patch<UpdateTagResponse>(`/tags/${code}/status`, data);
};

/** 删除标签 */
export const deleteTag = (code: string) => {
  return http.delete<void>(`/tags/${code}`);
};

/** 一键转移标签 */
export const transferTag = (data: TransferTagParams) => {
  return http.put<TransferTagResponse>('/tags/transfer', data);
};
