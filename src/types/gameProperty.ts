/**
 * 文件名: src/types/gameProperty.ts
 * 功能: 游戏属性相关类型定义
 * 所属模块: 游戏管理
 */

/**
 * 游戏属性（标签）信息
 */
export interface GamePropertyInfo {
  /** 标签ID */
  id: number;
  /** 标签名称 */
  name: string;
  description: string;
  status: 0 | 1;
  /** 创建时间 */
  createdAt: string;
}

/**
 * 游戏属性列表查询参数
 */
export interface GamePropertyListParams {
  /** 当前页码 */
  current?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 标签名称 */
  name?: string;
  /** 状态 */
  status?: 0 | 1;
}

/**
 * 游戏属性列表响应
 */
export interface GamePropertyListResponse {
  /** 标签列表 */
  list: GamePropertyInfo[];
  /** 总数 */
  total: number;
}
