/**
 * 音乐管理 API 服务
 * 提供音乐列表查询、上传、编辑、删除、状态管理能力
 */

import type {
  CreateMusicParams,
  CreateMusicResponse,
  MusicItem,
  MusicListParams,
  MusicListResponse,
  UploadMusicResponse,
} from '@/types/music';
import { http } from './request';

/**
 * 获取音乐列表（分页）
 * @param {MusicListParams} params - 查询参数
 * @returns {Promise<MusicListResponse>} 音乐列表数据
 */
export const getMusicList = (params: MusicListParams) => {
  return http.get<MusicListResponse>('/admin/musics/list', params);
};

/**
 * 上传音乐文件
 * @param {FormData} formData - 包含音乐文件的 FormData 对象
 * @returns {Promise<UploadMusicResponse>} 上传结果
 */
export const uploadMusic = (formData: FormData) => {
  return http.upload<UploadMusicResponse>('/admin/musics/upload', formData);
};

/**
 * 新增音乐
 * @param {CreateMusicParams} data - 音乐参数
 * @returns {Promise<CreateMusicResponse>} 创建结果（含 id）
 */
export const createMusic = (data: CreateMusicParams) => {
  return http.post<CreateMusicResponse>('/admin/musics/music', data);
};

/**
 * 更新音乐信息
 * @param {Partial<MusicItem> & { id: number }} data - 音乐数据（必须包含 id）
 * @returns {Promise<void>}
 */
export const updateMusic = (data: Partial<MusicItem> & { id: number }) => {
  return http.put<void>('/admin/music/update', data);
};

/**
 * 更新音乐启用/禁用状态
 * @param {number} id - 音乐ID
 * @param {0|1} status - 0=禁用 1=启用
 * @returns {Promise<void>}
 */
export const updateMusicStatus = (id: number, status: 0 | 1) => {
  return http.post<void>('/admin/music/updateStatus', { id, status });
};

/**
 * 删除单条音乐
 * @param {number} id - 音乐ID
 * @returns {Promise<void>}
 */
export const deleteMusic = (id: number) => {
  return http.delete<void>(`/musics/${id}`);
};

/**
 * 批量删除音乐
 * @param {number[]} ids - 音乐ID数组
 * @returns {Promise<void>}
 */
export const batchDeleteMusic = (ids: number[]) => {
  return http.post<void>('/music/batchDelete', { ids });
};
