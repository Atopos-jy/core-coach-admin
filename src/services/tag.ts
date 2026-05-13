import type { TagInfo } from '@/types';
import { http } from './request';

/**
 * 获取标签列表
 */
export async function getTagList(params: {
  current?: number;
  pageSize?: number;
  name?: string;
  status?: number;
}) {
  return http.get<{
    list: TagInfo[];
    total: number;
    current: number;
    pageSize: number;
  }>('/tag/list', params);
}

/**
 * 获取标签详情
 */
export async function getTagDetail(id: number) {
  return http.get<TagInfo>(`/tag/${id}`);
}

/**
 * 创建标签
 */
export async function createTag(
  data: Omit<TagInfo, 'id' | 'createdAt' | 'updatedAt'>,
) {
  return http.post<TagInfo>('/tag/create', data);
}

/**
 * 更新标签
 */
export async function updateTag(data: Partial<TagInfo> & { id: number }) {
  return http.put<void>('/tag/update', data);
}

/**
 * 删除标签
 */
export async function deleteTag(id: number) {
  return http.delete<void>(`/tag/${id}`);
}
