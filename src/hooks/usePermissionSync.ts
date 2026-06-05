/**
 * 权限同步 Hook
 * 在组件中监听跨标签页的权限变化
 */

import type { PermissionSyncCallback } from '@/utils/permissionSync';
import { permissionSync } from '@/utils/permissionSync';
import { useEffect, useRef } from 'react';

/**
 * 监听权限同步事件
 * @param callback 权限变化时的回调函数
 *   - 'update': 权限已更新
 *   - 'logout': 用户已登出（权限被清空）
 *   - 'login': 用户已登入（权限被设置）
 *
 * @example
 * // 场景1：用户在其他标签页登出时，当前页面自动跳转到登录页
 * usePermissionSync((event) => {
 *   if (event === 'logout') {
 *     window.location.href = '/login';
 *   }
 * });
 *
 * @example
 * // 场景2：权限更新时刷新当前页面
 * usePermissionSync((event) => {
 *   if (event === 'update') {
 *     window.location.reload();
 *   }
 * });
 */
export function usePermissionSync(callback: PermissionSyncCallback): void {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    permissionSync.setupSync();

    const stableCallback: PermissionSyncCallback = (event) => {
      callbackRef.current(event);
    };

    const unsubscribe = permissionSync.onSync(stableCallback);

    return () => {
      unsubscribe();
    };
  }, []);
}

/**
 * 手动触发权限同步
 * 用于在某个操作后主动刷新权限状态
 *
 * @example
 * // 用户更新了权限后，手动触发同步
 * const { triggerPermissionSync } = usePermissionSyncTrigger();
 *
 * const handlePermissionUpdate = async () => {
 *   await updatePermissionAPI();
 *   triggerPermissionSync('update');  // 手动触发同步
 * };
 */
export function usePermissionSyncTrigger() {
  return {
    triggerPermissionSync: (
      event: 'update' | 'logout' | 'login' = 'update',
    ) => {
      permissionSync.triggerSync(event);
    },
  };
}
