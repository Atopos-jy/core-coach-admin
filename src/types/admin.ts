/**
 * 管理员相关类型
 */

/**
 * 管理员信息（列表/详情）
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
 * 个人中心 - 管理员信息
 */
export interface CenterProfile {
  id: number;
  user_name: string; // 昵称
  email: string; // 邮箱
  avatar_url: string; // 头像URL
  role_name: string; // 角色名
}

/**
 * 个人中心 - 修改昵称请求
 */
export interface UpdateProfileRequest {
  user_name: string; // 新昵称
}

/**
 * 个人中心 - 修改邮箱请求
 */
export interface UpdateEmailRequest {
  cur_password: string; // 当前密码
  new_email: string; // 新邮箱
}

/**
 * 个人中心 - 修改邮箱响应
 */
export interface UpdateEmailResponse {
  id: string;
  email: string;
}

/**
 * 个人中心 - 头像上传响应
 */
export interface AvatarUploadResponse {
  id: number;
  avatar_url: string; // 头像路径
}

/**
 * 个人中心 - 消息通知项
 */
export interface CenterNotificationItem {
  id: number;
  type: number; // 类型：1安全提醒，2登录异常提醒
  content: string; // 内容
  is_read: boolean; // 是否已读
  created_at: string; // 消息创建时间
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
