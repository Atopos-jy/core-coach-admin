/**
 * 文件名: src/services/game.ts
 * 功能: 游戏管理 API 服务
 * 所属模块: 游戏管理
 */

import type {
  AdminFavoriteDetail,
  AdminFavoriteListParams,
  AdminFavoriteListResponse,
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

// ==================== 游戏列表 ====================

/**
 * 获取游戏方案列表
 * @param {GamePlanListParams} params - 查询参数
 * @returns {Promise<GamePlanListResponse>} 方案列表数据
 */
export const getGamePlans = (params: GamePlanListParams) => {
  return http.get<GamePlanListResponse>('/admin/game/plans', params);
};

/**
 * 获取游戏方案详情
 * @param {number} id - 方案ID
 * @returns {Promise<GamePlanDetail>} 方案详情
 */
export const getGamePlanDetail = (id: number) => {
  return http.get<GamePlanDetail>(`/admin/game/plans/${id}`);
};

/**
 * 删除单个游戏方案
 * @param {number} id - 方案ID
 * @returns {Promise<void>}
 */
export const deleteGamePlan = (id: number) => {
  return http.delete<void>(`/admin/game/plans/${id}`);
};

/**
 * 批量删除游戏方案
 * @param {number[]} ids - 方案ID数组
 * @returns {Promise<{ success_count: number }>} 删除结果
 */
export const batchDeleteGamePlans = (ids: number[]) => {
  return http.post<{ success_count: number }>(
    '/admin/game/plans/batch-delete',
    { ids },
  );
};

/**
 * 批量导出游戏方案
 * @param {number[]} ids - 方案ID数组
 * @returns {Promise<void>}
 */
export const exportGamePlans = (ids: number[]) => {
  return http.download('/admin/game/plans/export', { ids });
};

/**
 * 收藏单个游戏方案
 * @param {number} id - 方案ID
 * @returns {Promise<{ record_id: number; message: string }>} 收藏结果
 */
export const favoriteGamePlan = (id: number) => {
  return http.post<{ record_id: number; message: string }>(
    `/admin/game/plans/${id}/favorite`,
  );
};

/**
 * 批量收藏游戏方案
 * @param {number[]} ids - 方案ID数组
 * @returns {Promise<{ success_count: number }>} 收藏结果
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
 * @param {GamePropertyListParams} params - 查询参数
 * @returns {Promise<GamePropertyListResponse>} 类型列表数据
 */
export const getGamePropertyList = (params: GamePropertyListParams) => {
  return http.get<GamePropertyListResponse>('/admin/game/types', params);
};

/**
 * 获取游戏类型详情
 * @param {number} id - 类型ID
 * @returns {Promise<GamePropertyInfo>} 类型详情
 */
export const getGamePropertyDetail = (id: number) => {
  return http.get<GamePropertyInfo>(`/admin/game/types/${id}`);
};

/**
 * 创建游戏类型
 * @param {Partial<GamePropertyInfo>} data - 类型参数
 * @returns {Promise<GamePropertyInfo>} 创建的类型信息
 */
export const createGameProperty = (data: Partial<GamePropertyInfo>) => {
  return http.post<GamePropertyInfo>('/admin/game/types', data);
};

/**
 * 更新游戏类型
 * @param {Partial<GamePropertyInfo> & { id: number }} data - 类型参数（含id）
 * @returns {Promise<void>}
 */
export const updateGameProperty = (
  data: Partial<GamePropertyInfo> & { id: number },
) => {
  return http.put<void>(`/admin/game/types/${data.id}`, data);
};

/**
 * 更新游戏类型状态
 * @param {number} id - 类型ID
 * @param {0 | 1} status - 状态值
 * @returns {Promise<void>}
 */
export const updateGamePropertyStatus = (id: number, status: 0 | 1) => {
  return http.put<void>(`/admin/game/types/${id}/status`, { status });
};

/**
 * 删除游戏类型
 * @param {number} id - 类型ID
 * @returns {Promise<void>}
 */
export const deleteGameProperty = (id: number) => {
  return http.delete<void>(`/admin/game/types/${id}`);
};

// ==================== 管理员收藏 ====================

/**
 * 获取管理员收藏列表
 * @param {AdminFavoriteListParams} params - 查询参数
 * @returns {Promise<AdminFavoriteListResponse>} 收藏列表数据
 */
export const getAdminFavorites = (params: AdminFavoriteListParams) => {
  return http.get<AdminFavoriteListResponse>('/admin/game/favorites', params);
};

/**
 * 获取管理员收藏详情
 * @param {number} id - 收藏ID
 * @returns {Promise<AdminFavoriteDetail>} 收藏详情
 */
export const getAdminFavoriteDetail = (id: number) => {
  return http.get<AdminFavoriteDetail>(`/admin/game/favorites/${id}`);
};

/**
 * 删除单个管理员收藏
 * @param {number} id - 收藏ID
 * @returns {Promise<void>}
 */
export const deleteAdminFavorite = (id: number) => {
  return http.delete<void>(`/admin/game/favorites/${id}`);
};

/**
 * 批量删除管理员收藏
 * @param {number[]} ids - 收藏ID数组
 * @returns {Promise<{ success_count: number }>} 删除结果
 */
export const batchDeleteAdminFavorites = (ids: number[]) => {
  return http.post<{ success_count: number }>(
    '/admin/game/favorites/batch-delete',
    { ids },
  );
};

/**
 * 导出管理员收藏
 * @param {number[]} ids - 收藏ID数组
 * @returns {Promise<void>}
 */
export const exportAdminFavorites = (ids: number[]) => {
  return http.download('/admin/game/favorites/export', { ids });
};
