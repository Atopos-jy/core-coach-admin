/**
 * 文件名: src/services/game.ts
 * 功能: 游戏管理 API 服务
 * 所属模块: 游戏管理
 */

import type { GameInfo, GameListParams, GameListResponse } from '@/types/game';
import { http } from './request';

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
