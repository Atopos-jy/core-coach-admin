/**
 * 等级相关 API
 */

import type { LevelInfo } from '@/types';
import { http } from './request';

/**
 * 获取等级列表
 */
export const getLevelList = () => {
  return http.get<LevelInfo[]>('/level/list');
};

/**
 * 创建等级
 */
export const createLevel = (data: Partial<LevelInfo>) => {
  return http.post<void>('/level/create', data);
};

/**
 * 更新等级
 */
export const updateLevel = (data: Partial<LevelInfo>) => {
  return http.put<void>('/level/update', data);
};

/**
 * 删除等级
 */
export const deleteLevel = (id: number) => {
  return http.delete<void>(`/level/${id}`);
};

/**
 * 更新等级排序
 */
export const updateLevelOrder = (data: { ids: number[] }) => {
  return http.post<void>('/level/updateOrder', data);
};
