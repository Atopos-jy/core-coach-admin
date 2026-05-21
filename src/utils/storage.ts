export const storageKeys = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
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
