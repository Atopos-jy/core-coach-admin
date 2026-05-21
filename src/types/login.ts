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
