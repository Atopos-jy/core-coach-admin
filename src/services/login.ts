/**
 * 登录模块相关 API
 */
import type {
  CaptchaResponse,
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
  return http.post<LoginResponse>('/admin/login', data);
};

/**
 * 发送邮箱验证码
 */
export const sendEmailCode = (email: string) => {
  return http.post<void>('/admin/auth/email/code', { email });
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
 * 忘记密码/重置密码
 */
export const forgotPassword = (data: ForgotPasswordParams) => {
  return http.post<void>('/admin/auth/forgot-password', data);
};

/**
 * 刷新 Token
 */
export const refreshToken = (refreshToken: string) => {
  return http.post<RefreshResponse>('/refresh', { refreshToken });
};
