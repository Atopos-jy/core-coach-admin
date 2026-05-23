/**
 * 登录模块相关 API
 */
import type {
  CaptchaResponse,
  emailLoginParams,
  ForgotPasswordParams,
  LoginParams,
  LoginResponse,
  RefreshResponse,
} from '@/types';
import { http } from './request';

/**
 * 用户登录
 */
export const login = (data: LoginParams) => {
  return http.post<LoginResponse>('/admin/auth/login', data);
};

/**
 * 发送邮箱验证码
 */
export const sendEmailCode = (
  email: string,
  purpose: 'login' | 'reset_password' = 'login',
) => {
  return http.post<void>('/admin/auth/send-captcha', {
    email,
    purpose,
  });
};

export const emailLogin = (data: emailLoginParams) => {
  return http.post<LoginResponse>('/admin/auth/email_login', data);
};
/**
 * 获取图形验证码
 */
export const getCaptcha = () => {
  return http.get<CaptchaResponse>('/admin/auth/captcha');
};

/**
 * 退出登录
 */
export const logout = () => {
  return http.post<void>('/admin/auth/logout');
};

/**
 * 重置密码
 */
export const forgotPassword = (data: ForgotPasswordParams) => {
  return http.post<void>('/admin/auth/reset-password', data);
};

/**
 * 刷新 Token
 */
export const refreshToken = (refreshToken: string) => {
  return http.post<RefreshResponse>('/refresh', { refreshToken });
};

// 登录后获取用户详细信息
export const getUserInfo = () => {
  return http.get('/admin/auth/info');
};
