/**
 * 文件名: src/services/music.ts
 * 功能: 音乐管理 API 服务
 * 所属模块: 音乐管理
 */

import type {
  MusicInfo,
  MusicListParams,
  MusicListResponse,
} from '@/types/music';
import { http } from './request';

/**
 * 获取音乐列表
 */
export const getMusicList = (params: MusicListParams) => {
  return http.get<MusicListResponse>('/music/list', params);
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
export const updateMusic = (data: Partial<MusicInfo> & { id: number }) => {
  return http.put<void>('/music/update', data);
};

/**
 * 更新音乐状态
 */
export const updateMusicStatus = (id: number, status: 0 | 1) => {
  return http.post<void>('/music/updateStatus', { id, status });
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
