// src/hooks/useAuthStore.ts
import {
  getUserInfo,
  removeUserInfo,
  setUserInfo as setUserInfoToStorage,
  storageKeys,
} from '@/utils/storage';
import { useCallback, useEffect, useState } from 'react';

export function useAuthStore() {
  const [userInfo, setUserInfoState] = useState<any>(() => getUserInfo());

  // 设置用户信息（同时更新 storage 和 state）
  const setUserInfo = useCallback((info: any) => {
    setUserInfoToStorage(info);
    setUserInfoState(info);
  }, []);

  // 清除用户信息
  const clearUserInfo = useCallback(() => {
    removeUserInfo();
    setUserInfoState(null);
  }, []);

  // 监听 storage 变化（例如多标签页同时登录/登出）
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === storageKeys.userInfo) {
        setUserInfoState(getUserInfo());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return {
    userInfo,
    setUserInfo,
    clearUserInfo,
  };
}
