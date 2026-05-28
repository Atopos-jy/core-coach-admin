export interface LoginParams {
  account?: string;
  password?: string;
  captcha_id?: string;
  captcha_code?: string;
  email?: string;
  captcha?: string;
  remember_me?: boolean;
}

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

export interface emailLoginParams {
  email: string;
  captcha: string;
}

export interface CaptchaResponse {
  base64: string;
  captcha_id: string;
}

export interface ForgotPasswordParams {
  email: string;
  captcha: string;
  new_password: string;
}

export interface RefreshResponse {
  accessExpire: number;
  accessToken: string;
  refreshExpire: number;
  refreshToken: string;
}

export interface LoginFormValues extends Partial<LoginParams> {
  email?: string;
  loginType: 'account' | 'email';
}

/**
 * 登录后获取的用户信息（/admin/auth/info 响应）
 */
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

export interface AuthMenuItem {
  id: number;
  parent_id: number;
  name: string;
  menu_type: number;
  route_path: string;
  component: string;
  icon: string;
  sort: number;
  children?: AuthMenuItem[];
}
