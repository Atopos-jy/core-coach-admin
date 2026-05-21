export const storageKeys = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
  accessTokenExpiresAt: 'accessTokenExpiresAt',
  refreshTokenExpiresAt: 'refreshTokenExpiresAt',
  sessionId: 'sessionId',
  userInfo: 'userInfo',
} as const;

export function setItem<T>(key: string, value: T): void {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Failed to set storage key "${key}":`, error);
  }
}

export function getItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error(`Failed to get storage key "${key}":`, error);
    return null;
  }
}

export function removeItem(key: string): void {
  localStorage.removeItem(key);
}

// ==================== 用户信息 ====================

export function getUserInfo<T = any>(): T | null {
  return getItem<T>(storageKeys.userInfo);
}

export function setUserInfo<T>(info: T): void {
  setItem(storageKeys.userInfo, info);
}

export function removeUserInfo(): void {
  removeItem(storageKeys.userInfo);
}

// ==================== Token ====================

export function getAccessToken(): string | null {
  return localStorage.getItem(storageKeys.accessToken);
}

export function setAccessToken(token: string): void {
  localStorage.setItem(storageKeys.accessToken, token);
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(storageKeys.refreshToken);
}

export function setRefreshToken(token: string): void {
  localStorage.setItem(storageKeys.refreshToken, token);
}

export function getAccessTokenExpiresAt(): number | null {
  const value = localStorage.getItem(storageKeys.accessTokenExpiresAt);
  return value ? Number(value) : null;
}

export function setAccessTokenExpiresAt(expiresAt: number): void {
  localStorage.setItem(storageKeys.accessTokenExpiresAt, String(expiresAt));
}

export function getRefreshTokenExpiresAt(): number | null {
  const value = localStorage.getItem(storageKeys.refreshTokenExpiresAt);
  return value ? Number(value) : null;
}

export function setRefreshTokenExpiresAt(expiresAt: number): void {
  localStorage.setItem(storageKeys.refreshTokenExpiresAt, String(expiresAt));
}

export function getSessionId(): string | null {
  return localStorage.getItem(storageKeys.sessionId);
}

export function setSessionId(sessionId: string): void {
  localStorage.setItem(storageKeys.sessionId, sessionId);
}

export function removeTokens(): void {
  localStorage.removeItem(storageKeys.accessToken);
  localStorage.removeItem(storageKeys.refreshToken);
  localStorage.removeItem(storageKeys.accessTokenExpiresAt);
  localStorage.removeItem(storageKeys.refreshTokenExpiresAt);
  localStorage.removeItem(storageKeys.sessionId);
}
