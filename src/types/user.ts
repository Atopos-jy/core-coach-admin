/** 用户列表查询参数 */
export interface UserListParams {
  page?: number;
  page_size?: number;
  nick_name?: string;
  nick_id?: number;
  tag_id?: string;
  start_date?: string;
  end_date?: string;
}

/** 用户信息 */
export interface UserItem {
  id: number;
  account: number;
  open_id: string;
  nick_name: string;
  avatar_url: string;
  tag_id: number;
  tag_name?: string;
  tag_color?: string;
  status: number;
  max_login_count: number;
  last_login_time: string;
  created_at: string;
}

/** 用户列表响应 */
export interface UserListResponse {
  list: UserItem[];
  total: number;
  page: number;
  page_size: number;
}

/** 操作日志 */
export interface OperationLog {
  date: string;
  operator_id: number;
  operator_name: string;
  old_value: string | null;
  new_value: string | null;
}

/** 用户详情响应 */
export interface UserDetailResponse extends UserItem {
  operation_logs: OperationLog[];
}

/** 更新用户参数 */
export interface UpdateUserParams {
  tag_id: number;
  max_login_count: number;
}

/** 批量更新状态参数 */
export interface BatchUpdateStatusParams {
  ids: number[];
  status: number;
}

/** 批量更新状态响应 */
export interface BatchUpdateStatusResponse {
  success_count: number;
  fail_count: number;
  fail_details: string[];
}
