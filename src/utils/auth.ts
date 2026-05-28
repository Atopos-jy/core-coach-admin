// src/utils/auth.ts
import { logout, refreshToken } from '@/services/login';
import {
  getAccessToken,
  getAccessTokenExpiresAt,
  getRefreshToken,
  getRefreshTokenExpiresAt,
  getSessionId,
  getUserInfo,
  removeTokens,
  removeUserInfo,
  setAccessTokenExpiresAt,
  setAccessToken as setAccessTokenToStorage,
  setRefreshTokenExpiresAt,
  setRefreshToken as setRefreshTokenToStorage,
  setSessionId as setSessionIdToStorage,
} from '@/utils/storage';
import { history } from '@umijs/max';
import { message } from 'antd';

// 从 storage.ts 直接导出简单 getter
export {
  getAccessToken,
  getAccessTokenExpiresAt,
  getRefreshToken,
  getRefreshTokenExpiresAt,
  getSessionId,
};

export const TOKEN_CONFIG = {
  headerKey: 'Authorization',
  prefix: 'Bearer ',
  refreshThreshold: 5 * 60 * 1000,
  checkInterval: 60 * 1000,
};

// ---------- 只包装有业务逻辑的函数 ----------

export function setAccessToken(token: string, expiresInMinutes?: number): void {
  setAccessTokenToStorage(token);
  if (expiresInMinutes) {
    const expiresAt = Date.now() + expiresInMinutes * 60 * 1000;
    setAccessTokenExpiresAt(expiresAt);
  }
}

export function setRefreshToken(token: string, expiresInDays?: number): void {
  setRefreshTokenToStorage(token);
  if (expiresInDays) {
    const expiresAt = Date.now() + expiresInDays * 24 * 60 * 60 * 1000;
    setRefreshTokenExpiresAt(expiresAt);
  }
}

export function setTokens(
  accessToken: string,
  refreshToken: string,
  accessExpire?: number,
  refreshExpire?: number,
): void {
  setAccessToken(accessToken, accessExpire);
  setRefreshToken(refreshToken, refreshExpire);
}

export function removeToken(): void {
  removeTokens();
}

export function setSessionId(sessionId: string): void {
  setSessionIdToStorage(sessionId);
}

export function clearAuth(): void {
  removeTokens();
  removeUserInfo();
}

// 过期判断
export function isAccessTokenExpired(): boolean {
  const expiresAt = getAccessTokenExpiresAt();
  if (!expiresAt) return false;
  return expiresAt <= Date.now();
}

export function isAccessTokenExpiringSoon(): boolean {
  const expiresAt = getAccessTokenExpiresAt();
  if (!expiresAt) return true;
  return expiresAt - Date.now() <= TOKEN_CONFIG.refreshThreshold;
}

export function isRefreshTokenExpired(): boolean {
  const expiresAt = getRefreshTokenExpiresAt();
  if (!expiresAt) return true;
  return expiresAt <= Date.now();
}

// 跳转登录

export function redirectToLogin(): void {
  clearAuth();
  history.push('/login');
}

// 定时器控制

let refresherTimer: NodeJS.Timeout | null = null;
let isRefreshing = false;

export function stopTokenRefresher(): void {
  if (refresherTimer) {
    clearInterval(refresherTimer);
    refresherTimer = null;
  }
  isRefreshing = false;
}

export function getIsRefreshing(): boolean {
  return isRefreshing;
}

export function setIsRefreshing(value: boolean): void {
  isRefreshing = value;
}

// ---------- 刷新接口 ----------

export async function refreshTokenAPI(): Promise<{
  accessToken: string;
  refreshToken: string;
  accessExpire: number;
  refreshExpire: number;
}> {
  const refreshTokenValue = getRefreshToken();
  if (!refreshTokenValue || isRefreshTokenExpired()) {
    throw new Error('Refresh token invalid or expired');
  }
  const res = await refreshToken(refreshTokenValue);
  const {
    accessToken,
    refreshToken: newRefreshToken,
    accessExpire,
    refreshExpire,
  } = res;
  setTokens(accessToken, newRefreshToken, accessExpire, refreshExpire);
  return {
    accessToken,
    refreshToken: newRefreshToken,
    accessExpire,
    refreshExpire,
  };
}

// 主动刷新定时器
async function checkAndRefresh(): Promise<void> {
  if (!getAccessToken()) {
    stopTokenRefresher();
    return;
  }
  if (isRefreshTokenExpired()) {
    console.warn('Refresh token expired, redirect to login');
    clearAuth();
    redirectToLogin();
    stopTokenRefresher();
    return;
  }
  if (isAccessTokenExpiringSoon() && !isRefreshing) {
    isRefreshing = true;
    try {
      await refreshTokenAPI();
      console.log('Token refreshed proactively');
    } catch (error) {
      console.error('Proactive refresh failed:', error);
      clearAuth();
      redirectToLogin();
      stopTokenRefresher();
    } finally {
      isRefreshing = false;
    }
  }
}

export function startTokenRefresher(): void {
  if (refresherTimer) return;
  checkAndRefresh();
  refresherTimer = setInterval(checkAndRefresh, TOKEN_CONFIG.checkInterval);
}

// 退出登录认证工具函数

export const handleLogout = async (): Promise<void> => {
  try {
    await logout();
  } catch (error) {
    console.warn('退出API调用失败，继续执行本地清理');
  } finally {
    stopTokenRefresher();
    clearAuth();
    message.success('已退出登录');
    history.push('/login');
  }
};

export const isLoggedIn = (): boolean => {
  return !!getAccessToken() && !isAccessTokenExpired();
};

export const getCurrentUser = () => {
  return getUserInfo();
};

export const getToken = (): string | null => {
  return getAccessToken();
};
