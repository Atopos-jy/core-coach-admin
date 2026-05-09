/**
 * 通用 API 响应结构
 */

/**
 * 分页查询通用参数
 */
export interface PageParams {
  current?: number;
  pageSize?: number;
}

/**
 * 分页响应通用结构
 */
export interface PageResult<T> {
  list: T[];
  total: number;
  current: number;
  pageSize: number;
}
