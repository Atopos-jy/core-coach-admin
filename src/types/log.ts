/** 操作日志信息 */
export interface LogInfo {
  id: number;
  operator_name: string;
  operator_id: number;
  operator_avatar?: string;
  action: string;
  method: string;
  path: string;
  ip: string;
  resource_type: string;
  resource_id: string;
  status: string;
  created_at: string;
  request_data?: string;
}

/** 日志列表查询参数 */
export interface LogListParams {
  action?: string;
  date?: string;
  operator_name?: string;
  page?: number;
  page_size?: number;
  resource_type?: string;
}

/** 日志列表响应 */
export interface LogListData {
  list: LogInfo[];
  total: number;
  page: number;
  page_size: number;
}
