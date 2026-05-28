/**
 * 文件名: src/types/gameProperty.ts
 * 功能: 游戏类型相关类型定义
 * 所属模块: 游戏管理
 */

/**
 * 游戏类型信息
 */
export interface GamePropertyInfo {
  id: number;
  name: string;
  code: string;
  description: string;
  status: 0 | 1;
  created_at: string;
  updated_at: string;
}

/**
 * 游戏类型列表查询参数
 */
export interface GamePropertyListParams {
  page?: number;
  page_size?: number;
  name?: string;
  status?: 0 | 1;
}

/**
 * 游戏类型列表响应
 */
export interface GamePropertyListResponse {
  list: GamePropertyInfo[];
  total: number;
  page: number;
  page_size: number;
}
