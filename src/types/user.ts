/**
 * 用户、管理员相关类型
 */

export interface UserListParams {
  page?: number;
  page_size?: number;
  nick_name?: string;
  nick_id?: number;
  tag_id?: string;
  start_date?: string;
  end_date?: string;
}

export interface UserItem {
  id: number;
  user_id: number;
  open_id: string;
  nick_name: string;
  avatar_url: string;
  tag_id: number;
  status: number;
  max_login_count: number;
  last_login_time: string;
  created_at: string;
  updated_at: string;
}

export interface UserListResponse {
  list: UserItem[];
  total: number;
  page: number;
  page_size: number;
}

export interface OperationLog {
  date: string;
  operator_id: number;
  operator_name: string;
  old_value: string | null;
  new_value: string | null;
}

export interface UserDetailResponse extends UserItem {
  operation_logs: OperationLog[];
}

export interface UpdateUserParams {
  tag_id: number;
  max_login_count: number;
}

export interface BatchUpdateStatusParams {
  user_ids: number[];
  status: number;
}

export interface BatchUpdateStatusResponse {
  success_count: number;
  fail_count: number;
  fail_details: string[];
}

export interface UserInfo {
  id: number;
  username: string;
  avatar?: string;
  nickname: string;
  phone: string;
  storeId?: number;
  storeName?: string;
  levelId: number;
  levelName: string;
  tagId?: number; // 会员标签ID（单个）
  maxDevices?: number; // 最大登录设备数
  registerTime: string;
  lastLoginTime: string;
  createdAt?: string; // 创建时间
  status: number; // 状态：0-禁用，1-启用
  tagStatus?: number; // 关联标签的状态（冗余字段，用于快速判断）
}
