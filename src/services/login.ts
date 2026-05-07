/**
 * 登录模块相关 API
 */
import type {
  CaptchaResult,
  ForgotPasswordParams,
  LoginParams,
  LoginResult,
  RegisterParams,
} from '@/types';
import { http } from './request';

/**
 * 用户登录
 */
export const login = (data: LoginParams) => {
  return http.post<LoginResult>('/auth/login', data);
};

/**
 * 用户注册
 */
export const register = (data: RegisterParams) => {
  return http.post<LoginResult>('/auth/register', data);
};

/**
 * 发送邮箱验证码
 */
export const sendEmailCode = (email: string) => {
  return http.post<void>('/auth/email/code', { email });
};

/**
 * 获取图形验证码
 */
export const getCaptcha = () => {
  return http.get<CaptchaResult>('/auth/captcha');
};

/**
 * 退出登录
 */
export const logout = () => {
  return http.post<void>('/auth/logout');
};

/**
 * 忘记密码/重置密码
 */
export const forgotPassword = (data: ForgotPasswordParams) => {
  return http.post<void>('/auth/forgot-password', data);
};
