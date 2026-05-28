/**
 * 文件名: src/services/game.ts
 * 功能: 游戏管理 API 服务
 * 所属模块: 游戏管理
 */

import type {
  AdminFavoriteDetail,
  AdminFavoriteListParams,
  AdminFavoriteListResponse,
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
 * 删除游戏（复用批量删除接口，传单个id）
 */
export const deleteGame = (id: number) => {
  return http.post<void>('/games/batchDelete', { ids: [id] });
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
 * 删除单个游戏方案
 */
export const deleteGamePlan = (id: number) => {
  return http.delete<void>(`/admin/game/plans/${id}`);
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

/**
 * 收藏单个游戏方案
 */
export const favoriteGamePlan = (id: number) => {
  return http.post<{ record_id: number; message: string }>(
    `/admin/game/plans/${id}/favorite`,
  );
};

/**
 * 批量收藏游戏方案
 */
export const batchFavoriteGamePlans = (ids: number[]) => {
  return http.post<{ success_count: number }>(
    '/admin/game/plans/batch-favorite',
    { ids },
  );
};

// ==================== 游戏类型管理 ====================

/**
 * 获取游戏类型列表
 */
export const getGamePropertyList = (params: GamePropertyListParams) => {
  return http.get<GamePropertyListResponse>('/admin/game/types', params);
};

/**
 * 获取游戏类型详情
 */
export const getGamePropertyDetail = (id: number) => {
  return http.get<GamePropertyInfo>(`/admin/game/types/${id}`);
};

/**
 * 创建游戏类型
 */
export const createGameProperty = (data: Partial<GamePropertyInfo>) => {
  return http.post<GamePropertyInfo>('/admin/game/types', data);
};

/**
 * 更新游戏类型
 */
export const updateGameProperty = (
  data: Partial<GamePropertyInfo> & { id: number },
) => {
  return http.put<void>(`/admin/game/types/${data.id}`, data);
};

/**
 * 更新游戏类型状态
 */
export const updateGamePropertyStatus = (id: number, status: 0 | 1) => {
  return http.put<void>(`/admin/game/types/${id}/status`, { status });
};

/**
 * 删除游戏类型
 */
export const deleteGameProperty = (id: number) => {
  return http.delete<void>(`/admin/game/types/${id}`);
};

// ==================== 管理员收藏 ====================

/**
 * 获取管理员收藏列表
 */
export const getAdminFavorites = (params: AdminFavoriteListParams) => {
  return http.get<AdminFavoriteListResponse>('/admin/game/favorites', params);
};

/**
 * 获取管理员收藏详情
 */
export const getAdminFavoriteDetail = (id: number) => {
  return http.get<AdminFavoriteDetail>(`/admin/game/favorites/${id}`);
};

/**
 * 删除单个管理员收藏
 */
export const deleteAdminFavorite = (id: number) => {
  return http.delete<void>(`/admin/game/favorites/${id}`);
};

/**
 * 批量删除管理员收藏
 */
export const batchDeleteAdminFavorites = (ids: number[]) => {
  return http.post<{ success_count: number }>(
    '/admin/game/favorites/batch-delete',
    { ids },
  );
};

/**
 * 导出管理员收藏
 */
export const exportAdminFavorites = (ids: number[]) => {
  return http.download('/admin/game/favorites/export', { ids });
};
