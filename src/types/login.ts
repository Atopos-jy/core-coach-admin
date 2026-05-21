export interface LoginParams {
  username: string;
  password?: string;
  captcha?: string;
  captchaId?: string;
  rememberMe?: boolean;
}

export interface LoginResult {
  token: string;
  sessionId: string;
  accessToken: string;
  refreshToken: string;
  accessExpire: number; // accessToken 有效期（分钟）
  refreshExpire: number; // refreshToken 有效期（分钟）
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

export interface CaptchaResult {
  image: string;
  captchaId: string;
}

export interface ForgotPasswordParams {
  email: string;
  emailCode: string;
  newPassword: string;
}

export interface LoginFormValues extends Partial<LoginParams> {
  email?: string;
  loginType: 'account' | 'email';
}
