/**
 * 文件名: src/types/music.ts
 * 功能: 音乐相关类型定义
 * 所属模块: 音乐管理
 */

/**
 * 音乐信息
 */
export interface MusicInfo {
  /** 音乐ID */
  id: number;
  /** 音乐名称 */
  name: string;
  /** 时长 */
  duration: string;
  /** 分类 */
  category: string;
  /** 状态 (0-禁用 1-启用) */
  status: 0 | 1;
  /** 创建时间 */
  createTime: string;
}

/**
 * 音乐列表查询参数
 */
export interface MusicListParams {
  /** 当前页码 */
  current?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 音乐名称 */
  name?: string;
  /** 分类 */
  category?: string;
}

/**
 * 音乐列表响应
 */
export interface MusicListResponse {
  /** 音乐列表 */
  list: MusicInfo[];
  /** 总数 */
  total: number;
}
