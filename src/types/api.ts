/** 通用API响应 */
export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
  success: boolean;
}

/** 分页参数 */
export interface PageParams {
  current?: number;
  pageSize?: number;
}

/** 分页结果 */
export interface PageResult<T> {
  list: T[];
  total: number;
  current: number;
  pageSize: number;
}
