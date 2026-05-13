/**
 * 音乐管理相关 API
 */

import type { MusicInfo, MusicListParams, PageResult } from '@/types';
import { http } from './request';

/**
 * 获取音乐列表
 */
export const getMusicList = (params: MusicListParams) => {
  return http.get<PageResult<MusicInfo>>('/music/list', { params });
};

/**
 * 创建音乐
 */
export const createMusic = (data: Partial<MusicInfo>) => {
  return http.post<void>('/music/create', data);
};

/**
 * 更新音乐
 */
export const updateMusic = (data: Partial<MusicInfo>) => {
  return http.put<void>('/music/update', data);
};

/**
 * 删除音乐
 */
export const deleteMusic = (id: number) => {
  return http.delete<void>(`/music/${id}`);
};

/**
 * 批量删除音乐
 */
export const batchDeleteMusic = (ids: number[]) => {
  return http.post<void>('/music/batchDelete', { ids });
};

/**
 * 更新音乐状态
 */
export const updateMusicStatus = (data: { id: number; status: number }) => {
  return http.put<void>('/music/updateStatus', data);
};
