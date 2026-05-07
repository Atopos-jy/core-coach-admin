/**
 * 登录模块相关 API
 */
import type { UserInfo } from '@/types';
import { http } from './request';

// --- 类型定义 ---

export interface LoginParams {
  /** 用户名或邮箱 */
  username: string;
  /** 密码 */
  password?: string;
  /** 图形验证码或邮箱验证码 */
  captcha?: string;
  /** 验证码 ID (图形验证码场景) */
  captchaId?: string;
  /** 记住我 */
  rememberMe?: boolean;
}

export interface LoginResult {
  /** 身份令牌 */
  token: string;
  /** 用户信息 */
  userInfo: UserInfo;
}

export interface RegisterParams {
  username: string;
  email: string;
  emailCode: string;
  password: string;
}

export interface CaptchaResult {
  /** 验证码图片 Base64 */
  image: string;
  /** 验证码唯一标识 */
  captchaId: string;
}

export interface ForgotPasswordParams {
  /** 邮箱 */
  email: string;
  /** 邮箱验证码 */
  emailCode: string;
  /** 新密码 */
  newPassword: string;
}

// --- 接口实现 ---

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
