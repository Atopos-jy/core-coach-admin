import { UserInfo } from './user';

export interface LoginParams {
  username: string;
  password?: string;
  captcha?: string;
  captchaId?: string;
  rememberMe?: boolean;
}

export interface LoginResult {
  token: string;
  userInfo: UserInfo;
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
