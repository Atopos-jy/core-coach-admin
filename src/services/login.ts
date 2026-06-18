/**
 * 登录认证 API 服务
 * 提供账号登录、邮箱登录、验证码、退出登录、密码重置、Token刷新能力
 */

import type {
  AuthInfoResponse,
  CaptchaResponse,
  emailLoginParams,
  ForgotPasswordParams,
  LoginParams,
  LoginResponse,
  RefreshResponse,
} from '@/types';
import { setUserInfo } from '@/utils/storage';
import { http } from './request';

/**
 * 账号密码登录
 * @param {LoginParams} data - 登录参数
 * @returns {Promise<LoginResponse>} 登录结果（含 Token 信息）
 */
export const login = (data: LoginParams) => {
  return http.post<LoginResponse>('/admin/auth/login', data);
};

/**
 * 发送邮箱验证码
 * @param {string} email - 目标邮箱
 * @param {'login' | 'reset_password'} purpose - 验证码用途，默认 'login'
 * @returns {Promise<void>}
 */
export const sendEmailCode = (
  email: string,
  purpose: 'login' | 'reset_password' | 'reset_email' = 'login',
) => {
  return http.post<void>('/admin/auth/send-captcha', {
    email,
    purpose,
  });
};

/**
 * 邮箱验证码登录
 * @param {emailLoginParams} data - 邮箱登录参数
 * @returns {Promise<LoginResponse>} 登录结果（含 Token 信息）
 */
export const emailLogin = (data: emailLoginParams) => {
  return http.post<LoginResponse>('/admin/auth/email_login', data);
};

/**
 * 获取图形验证码
 * @returns {Promise<CaptchaResponse>} 验证码图片和验证码ID
 */
export const getCaptcha = () => {
  return http.get<CaptchaResponse>('/admin/auth/captcha');
};

/**
 * 退出登录
 * @returns {Promise<void>}
 */
export const logout = () => {
  return http.post<void>('/admin/auth/logout');
};

/**
 * 重置密码
 * @param {ForgotPasswordParams} data - 重置参数
 * @returns {Promise<void>}
 */
export const forgotPassword = (data: ForgotPasswordParams) => {
  return http.post<void>('/admin/auth/reset-password', data);
};

/**
 * 刷新 Token
 * @param {string} refreshToken - 刷新令牌
 * @returns {Promise<RefreshResponse>} 新的 Token 信息
 */
export const refreshToken = (refresh_token: string) => {
  return http.post<RefreshResponse>(
    '/admin/auth/refresh',
    { refresh_token },
    { _skipAuthRefresh: true },
  );
};

/**
 * 获取当前登录用户信息
 * @description 登录后调用，获取用户详细信息
 * @returns {Promise<any>} 用户信息
 */
export const getUserInfo = () => {
  return http.get('/admin/auth/info');
};

/**
 * 获取最新用户信息并缓存到 localStorage
 * @description 每次页面刷新时调用，确保菜单、权限等数据是最新的
 * @returns {Promise<AuthInfoResponse>} 用户信息
 */
export const fetchAndCacheAuthInfo = async (): Promise<AuthInfoResponse> => {
  const authInfo = (await getUserInfo()) as AuthInfoResponse;
  setUserInfo({
    userId: authInfo.user_id,
    username: authInfo.username,
    avatar_url: authInfo.avatar_url,
    account: authInfo.account,
    email: authInfo.email,
    role_id: authInfo.role_id,
    role_name: authInfo.role_name,
    permissions: authInfo.permissions,
    menus: authInfo.menus,
  });
  return authInfo;
};
