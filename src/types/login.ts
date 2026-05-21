export interface LoginParams {
  username: string;
  password?: string;
  captcha?: string;
  captchaId?: string;
  rememberMe?: boolean;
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

export interface RegisterParams {
  username: string;
  email: string;
  emailCode: string;
  password: string;
}

export interface CaptchaResponse {
  base64: string;
  captcha_id: string;
}

export interface ForgotPasswordParams {
  email: string;
  emailCode: string;
  newPassword: string;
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
