/** 登录参数 */
export interface LoginParams {
  account?: string;
  password?: string;
  captcha_id?: string;
  captcha_code?: string;
  email?: string;
  captcha?: string;
  remember_me?: boolean;
}

/** 登录响应 */
export interface LoginResponse {
  sessionId: string;
  accessToken: string;
  refreshToken: string;
  accessExpire: number;
  refreshExpire: number;
  userId: number;
  username: string;
  avatar_url: string;
  status: number;
}

/** 邮箱登录参数 */
export interface emailLoginParams {
  email: string;
  captcha: string;
}

/** 验证码响应 */
export interface CaptchaResponse {
  base64: string;
  captcha_id: string;
}

/** 忘记密码参数 */
export interface ForgotPasswordParams {
  email: string;
  captcha: string;
  new_password: string;
}

/** 刷新令牌响应 */
export interface RefreshResponse {
  accessExpire: number;
  accessToken: string;
  refreshExpire: number;
  refreshToken: string;
}

/** 登录表单值 */
export interface LoginFormValues extends Partial<LoginParams> {
  email?: string;
  loginType: 'account' | 'email';
}

/** 认证信息响应 */
export interface AuthInfoResponse {
  user_id: number;
  account: string;
  username: string;
  avatar_url: string;
  email: string;
  role_id: number;
  role_name: string;
  permissions: string[];
  menus: AuthMenuItem[];
}

/** 认证菜单项 */
export interface AuthMenuItem {
  id: number;
  parent_id: number;
  name: string;
  menu_type: number;
  route_path: string;
  component: string;
  icon: string;
  sort: number;
  status?: number;
  hide_in_menu: 0 | 1;
  children?: AuthMenuItem[];
}
