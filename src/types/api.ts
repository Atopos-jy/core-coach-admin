/**
 * 通用 API 响应结构
 */
export interface ApiResponse<T = any> {
  /** 状态码 (200 为成功) */
  code: number;
  /** 响应数据 */
  data: T;
  /** 消息提示 */
  message: string;
  /** 是否成功 */
  success: boolean;
}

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
