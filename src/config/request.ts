/**
 * 请求相关配置
 */

import type { AxiosRequestConfig } from 'axios';

/**
 * 环境变量获取
 */
const getEnvValue = (key: string, defaultValue?: string): string => {
  // Umi 框架会将环境变量注入到 process.env 中
  // 格式为 UMI_ENV_XXX 或在 .env 文件中定义
  const value = (process as any).env?.[key] ?? defaultValue ?? '';
  return value;
};

/**
 * Token 配置
 */
export const TOKEN_CONFIG = {
  /** Token 存储的 key */
  storageKey: 'token',
  /** 请求头中的 key */
  headerKey: 'Authorization',
  /** Token 前缀 */
  prefix: 'Bearer ',
};

/**
 * 获取 Token
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_CONFIG.storageKey);
}

/**
 * 设置 Token
 */
export function setToken(token: string): void {
  localStorage.setItem(TOKEN_CONFIG.storageKey, token);
}

/**
 * 移除 Token
 */
export function removeToken(): void {
  localStorage.removeItem(TOKEN_CONFIG.storageKey);
}

/**
 * 用户信息存储 key
 */
export const USER_INFO_KEY = 'userInfo';

/**
 * 获取用户信息
 */
export function getUserInfo<T = any>(): T | null {
  const info = localStorage.getItem(USER_INFO_KEY);
  return info ? JSON.parse(info) : null;
}

/**
 * 设置用户信息
 */
export function setUserInfo<T>(info: T): void {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(info));
}

/**
 * 移除用户信息
 */
export function removeUserInfo(): void {
  localStorage.removeItem(USER_INFO_KEY);
}

/**
 * 清除所有认证信息
 */
export function clearAuth(): void {
  removeToken();
  removeUserInfo();
}

/**
 * API 配置
 */
export const API_CONFIG = {
  /** API 基础地址 */
  baseURL: getEnvValue('API_BASE_URL', '/api'),
  /** 请求超时时间 */
  timeout: Number(getEnvValue('API_TIMEOUT', '10000')),
};

/**
 * Axios 基础配置
 */
export const requestConfig: AxiosRequestConfig = {
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
};

/**
 * 跳转到登录页
 */
export function redirectToLogin(): void {
  clearAuth();
  window.location.href = '/login';
}
