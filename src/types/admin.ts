/**
 * 管理员相关类型
 */

/**
 * 管理员信息
 */
export interface AdminInfo {
  id: number;
  username: string;
  nickname: string;
  real_name: string;
  avatar?: string;
  email: string;
  role_id: number;
  role_name?: string;
  last_login_time?: string;
  last_login_ip?: string;
  status: number;
  created_at: string;
}

/**
 * 管理员列表查询参数
 */
export interface AdminListParams {
  page?: number;
  page_size?: number;
  username?: string;
  role_id?: number;
  status?: number;
}

/**
 * 管理员列表响应
 */
export interface AdminListResponse {
  list: AdminInfo[];
  total: number;
  page: number;
  page_size: number;
}

/**
 * 创建管理员参数
 */
export interface CreateAdminParams {
  username: string;
  password: string;
  nickname: string;
  real_name: string;
  email: string;
  role_id: number;
  status: number;
}

/**
 * 更新管理员参数
 */
export interface UpdateAdminParams {
  nickname?: string;
  real_name?: string;
  email?: string;
  role_id?: number;
  status?: number;
}

/**
 * 重置密码响应
 */
export interface ResetPasswordResponse {
  message: string;
}

/**
 * 系统配置
 */
export interface SystemConfig {
  [key: string]: any;
}
