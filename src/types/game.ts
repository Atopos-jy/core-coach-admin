/**
 * 文件名: src/types/game.ts
 * 功能: 游戏相关类型定义
 * 所属模块: 游戏管理
 */

/**
 * 游戏信息
 */
export interface GameInfo {
  /** 游戏ID */
  id: number;
  /** 游戏名称 */
  name: string;
  /** 年龄段 */
  age: number;
  /** 游戏形式 */
  gameType: string;
  /** 状态 (0-禁用 1-启用) */
  status: 0 | 1;
  /** 创建时间 */
  createdAt: string;
}

/**
 * 游戏列表查询参数
 */
export interface GameListParams {
  /** 当前页码 */
  current?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 游戏名称 */
  name?: string;
  /** 游戏形式 */
  gameType?: string;
  /** 状态 */
  status?: 0 | 1;
  /** 创建时间范围 */
  createdAtRange?: [string, string];
}

/**
 * 游戏列表响应
 */
export interface GameListResponse {
  /** 游戏列表 */
  list: GameInfo[];
  /** 总数 */
  total: number;
}
