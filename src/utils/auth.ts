// src/utils/auth.ts
import { logout as logoutApi } from '@/services/login';
import { getUserInfo, removeUserInfo } from '@/utils/storage';
import { history } from '@umijs/max';
import { message } from 'antd';
import axios from 'axios';

// ==================== Token 存储配置 ====================
// 接口返回 accessExpire(分钟)/refreshExpire(天)，存储为过期时间戳
const TOKEN_KEYS = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
  accessTokenExpiresAt: 'accessTokenExpiresAt', // 过期时间戳(毫秒)
  refreshTokenExpiresAt: 'refreshTokenExpiresAt', // 过期时间戳(毫秒)
  sessionId: 'sessionId',
};

export const TOKEN_CONFIG = {
  headerKey: 'Authorization',
  prefix: 'Bearer ',
  refreshThreshold: 5 * 60 * 1000,
  checkInterval: 60 * 1000,
};

// ---------- 存储层 ----------

export function setAccessToken(token: string, expiresInMinutes?: number): void {
  localStorage.setItem(TOKEN_KEYS.accessToken, token);
  if (expiresInMinutes) {
    const expiresAt = Date.now() + expiresInMinutes * 60 * 1000;
    localStorage.setItem(TOKEN_KEYS.accessTokenExpiresAt, String(expiresAt));
  }
}

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEYS.accessToken);
}

export function getAccessTokenExpiresAt(): number | null {
  const value = localStorage.getItem(TOKEN_KEYS.accessTokenExpiresAt);
  return value ? Number(value) : null;
}

export function setRefreshToken(token: string, expiresInDays?: number): void {
  localStorage.setItem(TOKEN_KEYS.refreshToken, token);
  if (expiresInDays) {
    const expiresAt = Date.now() + expiresInDays * 24 * 60 * 60 * 1000;
    localStorage.setItem(TOKEN_KEYS.refreshTokenExpiresAt, String(expiresAt));
  }
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(TOKEN_KEYS.refreshToken);
}

export function getRefreshTokenExpiresAt(): number | null {
  const value = localStorage.getItem(TOKEN_KEYS.refreshTokenExpiresAt);
  return value ? Number(value) : null;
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
  localStorage.removeItem(TOKEN_KEYS.accessToken);
  localStorage.removeItem(TOKEN_KEYS.refreshToken);
  localStorage.removeItem(TOKEN_KEYS.accessTokenExpiresAt);
  localStorage.removeItem(TOKEN_KEYS.refreshTokenExpiresAt);
  localStorage.removeItem(TOKEN_KEYS.sessionId);
}

export function setSessionId(sessionId: string): void {
  localStorage.setItem(TOKEN_KEYS.sessionId, sessionId);
}

export function getSessionId(): string | null {
  return localStorage.getItem(TOKEN_KEYS.sessionId);
}

export function clearAuth(): void {
  removeToken();
  removeUserInfo();
}

// ---------- 过期判断 ----------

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

// ---------- 跳转登录（定义在 checkAndRefresh 之前）----------

export function redirectToLogin(): void {
  clearAuth();
  history.push('/login');
}

// ---------- 定时器控制（定义在 checkAndRefresh 之前）----------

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
  const response = await axios.post('/v1/refresh', {
    refreshToken: refreshTokenValue,
  });
  const {
    accessToken,
    refreshToken: newRefreshToken,
    accessExpire,
    refreshExpire,
  } = response.data.data;
  setTokens(accessToken, newRefreshToken, accessExpire, refreshExpire);
  return {
    accessToken,
    refreshToken: newRefreshToken,
    accessExpire,
    refreshExpire,
  };
}

// ---------- 主动刷新定时器 ----------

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

// ---------- 对外暴露的认证工具函数 ----------

export const handleLogout = async (): Promise<void> => {
  try {
    await logoutApi();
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
  return !!getAccessToken();
};

export const getCurrentUser = () => {
  return getUserInfo();
};

export const getToken = (): string | null => {
  return getAccessToken();
};
