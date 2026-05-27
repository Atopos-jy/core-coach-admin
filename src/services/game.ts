/**
 * 文件名: src/services/game.ts
 * 功能: 游戏管理 API 服务
 * 所属模块: 游戏管理
 */

import type {
  GameInfo,
  GameListParams,
  GameListResponse,
  GamePlanDetail,
  GamePlanListParams,
  GamePlanListResponse,
} from '@/types/game';
import type {
  GamePropertyInfo,
  GamePropertyListParams,
  GamePropertyListResponse,
} from '@/types/gameProperty';
import { http } from './request';

// ==================== 游戏管理 ====================

/**
 * 获取游戏列表
 */
export const getGameList = (params: GameListParams) => {
  return http.get<GameListResponse>('/games/list', params);
};

/**
 * 获取游戏详情
 */
export const getGameDetail = (id: number) => {
  return http.get<GameInfo>(`/games/${id}`);
};

/**
 * 创建游戏
 */
export const createGame = (data: Partial<GameInfo>) => {
  return http.post<GameInfo>('/games/create', data);
};

/**
 * 更新游戏
 */
export const updateGame = (data: Partial<GameInfo> & { id: number }) => {
  return http.put<void>('/games/update', data);
};

/**
 * 更新游戏状态
 */
export const updateGameStatus = (id: number, status: 0 | 1) => {
  return http.post<void>('/games/updateStatus', { id, status });
};

/**
 * 删除游戏
 */
export const deleteGame = (id: number) => {
  return http.delete<void>(`/games/${id}`);
};

/**
 * 批量删除游戏
 */
export const batchDeleteGames = (ids: number[]) => {
  return http.post<void>('/games/batchDelete', { ids });
};

/**
 * 批量导入游戏
 */
export const batchImportGames = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return http.post<void>('/games/batchImport', formData);
};

/**
 * 导出游戏列表
 */
export const exportGameList = (params: GameListParams, filename?: string) => {
  return http.download('/games/export', params, filename);
};

// ==================== 游戏方案 ====================

/**
 * 获取游戏方案列表
 */
export const getGamePlans = (params: GamePlanListParams) => {
  return http.get<GamePlanListResponse>('/admin/game/plans', params);
};

/**
 * 获取游戏方案详情
 */
export const getGamePlanDetail = (id: number) => {
  return http.get<GamePlanDetail>(`/admin/game/plans/${id}`);
};

/**
 * 批量删除游戏方案
 */
export const batchDeleteGamePlans = (ids: number[]) => {
  return http.post<{ success_count: number }>(
    '/admin/game/plans/batch-delete',
    { ids },
  );
};

/**
 * 批量导出游戏方案
 */
export const exportGamePlans = (ids: number[]) => {
  return http.download('/admin/game/plans/export', { ids });
};

// ==================== 游戏属性管理 ====================

/**
 * 获取游戏属性列表
 */
export const getGamePropertyList = (params: GamePropertyListParams) => {
  return http.get<GamePropertyListResponse>('/game-properties/list', params);
};

/**
 * 获取游戏属性详情
 */
export const getGamePropertyDetail = (id: number) => {
  return http.get<GamePropertyInfo>(`/game-properties/${id}`);
};

/**
 * 创建游戏属性
 */
export const createGameProperty = (data: Partial<GamePropertyInfo>) => {
  return http.post<GamePropertyInfo>('/game-properties/create', data);
};

/**
 * 更新游戏属性
 */
export const updateGameProperty = (
  data: Partial<GamePropertyInfo> & { id: number },
) => {
  return http.put<void>('/game-properties/update', data);
};

/**
 * 更新游戏属性状态
 */
export const updateGamePropertyStatus = (id: number, status: 0 | 1) => {
  return http.post<void>('/game-properties/updateStatus', { id, status });
};

/**
 * 删除游戏属性
 */
export const deleteGameProperty = (id: number) => {
  return http.delete<void>(`/game-properties/${id}`);
};
