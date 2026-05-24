/**
 * 管理员相关类型
 */

/**
 * 管理员信息
 */
export interface AdminInfo {
  id: number;
  account: string; // 登录账号
  username: string; // 真实姓名
  email: string; // 邮箱
  role_id: number; // 角色ID
  role_name?: string; // 角色名称
  status: number; // 状态：1启用 0禁用
  last_login_time?: string; // 最近登录时间
  created_at?: string; // 创建时间
}

/**
 * 管理员列表查询参数
 */
export interface AdminListParams {
  page?: number;
  page_size?: number;
  account?: string; // 搜索：登录账号
  role_id?: number; // 筛选：角色ID
  status?: number; // 筛选：状态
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
  account: string; // 登录账号，必填，唯一
  username: string; // 真实姓名，必填
  email: string; // 邮箱，必填
  role_id: number; // 分配角色ID，必填
  password: string; // 登录密码，必填
  status?: number; // 账号状态，可选，默认1
}

/**
 * 更新管理员参数
 */
export interface UpdateAdminParams {
  account: string; // 管理员账号，必填
  username: string; // 真实姓名，必填
  email: string; // 邮箱，必填
  role_id: number; // 分配角色ID，必填
  status: number; // 账号状态，必填
  password?: string; // 登录密码，可选（不填表示不修改）
}
