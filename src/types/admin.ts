/** 管理员信息 */
export interface AdminInfo {
  id: number;
  account: string;
  username: string;
  email: string;
  role_id: number;
  role_name?: string;
  status: number;
  last_login_time?: string;
  created_at?: string;
}

/** 个人中心资料 */
export interface CenterProfile {
  id: number;
  user_name: string;
  email: string;
  avatar_url: string;
  role_name: string;
}

/** 更新资料请求 */
export interface UpdateProfileRequest {
  user_name: string;
}

/** 更新邮箱请求 */
export interface UpdateEmailRequest {
  cur_password: string;
  new_email: string;
}

/** 更新邮箱响应 */
export interface UpdateEmailResponse {
  message: string;
  operation_id: string;
}

/** 头像上传响应 */
export interface AvatarUploadResponse {
  id: number;
  avatar_url: string;
}

/** 通知消息项 */
export interface CenterNotificationItem {
  id: number;
  type: number;
  content: string;
  is_read: boolean;
  created_at: string;
}

/** 管理员列表查询参数 */
export interface AdminListParams {
  page?: number;
  page_size?: number;
  account?: string;
  role_id?: number;
  status?: number;
}

/** 管理员列表响应 */
export interface AdminListResponse {
  list: AdminInfo[];
  total: number;
  page: number;
  page_size: number;
}

/** 创建管理员参数 */
export interface CreateAdminParams {
  account: string;
  username: string;
  email: string;
  role_id: number;
  password: string;
  status?: number;
}

/** 更新管理员参数 */
export interface UpdateAdminParams {
  account: string;
  username: string;
  email: string;
  role_id: number;
  status: number;
  password?: string;
}
