import type { TagInfo } from '@/types';
import { request } from '@umijs/max';

/**
 * 获取标签列表
 */
export async function getTagList(params: {
  current?: number;
  pageSize?: number;
  name?: string;
  status?: number;
}) {
  return request<{
    code: number;
    data: {
      list: TagInfo[];
      total: number;
      current: number;
      pageSize: number;
    };
    message: string;
    success: boolean;
  }>('/api/tag/list', {
    method: 'GET',
    params,
  });
}

/**
 * 获取标签详情
 */
export async function getTagDetail(id: number) {
  return request<TagInfo>(`/api/tag/${id}`, {
    method: 'GET',
  });
}

/**
 * 创建标签
 */
export async function createTag(
  data: Omit<TagInfo, 'id' | 'createdAt' | 'updatedAt'>,
) {
  return request<TagInfo>('/api/tag/create', {
    method: 'POST',
    data,
  });
}

/**
 * 更新标签
 */
export async function updateTag(data: Partial<TagInfo> & { id: number }) {
  return request('/api/tag/update', {
    method: 'PUT',
    data,
  });
}

/**
 * 删除标签
 */
export async function deleteTag(id: number) {
  return request(`/api/tag/${id}`, {
    method: 'DELETE',
  });
}
