/**
 * 权限同步工具
 * 处理多标签页之间的权限同步
 */

import { storageKeys } from '@/utils/storage';

export type PermissionSyncCallback = (
  event: 'update' | 'logout' | 'login'
) => void;

/**
 * 权限同步管理器
 */
class PermissionSyncManager {
  private callbacks: PermissionSyncCallback[] = [];
  private isListening = false;
  private storageHandler: ((event: StorageEvent) => void) | null = null;

  /**
   * 监听 localStorage 变化
   * 用于同步其他标签页的权限更新
   */
  setupSync() {
    if (this.isListening) return;

    this.isListening = true;

    this.storageHandler = (event: StorageEvent) => {
      // 只关心 userInfo 变化
      if (event.key === storageKeys.userInfo) {
        if (event.newValue) {
          // 权限更新
          this.notifyCallbacks('update');
        } else if (event.oldValue && !event.newValue) {
          // 权限被清空（用户登出）
          this.notifyCallbacks('logout');
        }
      }
    };

    window.addEventListener('storage', this.storageHandler);
  }

  /**
   * 取消监听
   */
  teardownSync() {
    this.isListening = false;
    this.callbacks = [];
    if (this.storageHandler) {
      window.removeEventListener('storage', this.storageHandler);
      this.storageHandler = null;
    }
  }

  /**
   * 注册同步回调
   * @param callback 当权限变化时的回调函数
   *   - 'update': 权限已更新
   *   - 'logout': 用户已登出（权限被清空）
   *   - 'login': 用户已登入（权限被设置）
   * @returns 取消注册函数
   *
   * @example
   * const unsubscribe = permissionSync.onSync((event) => {
   *   if (event === 'logout') {
   *     // 刷新页面或跳转到登录页
   *     window.location.href = '/login';
   *   }
   * });
   *
   * // 组件卸载时取消监听
   * return () => unsubscribe();
   */
  onSync(callback: PermissionSyncCallback): () => void {
    this.callbacks.push(callback);

    // 返回取消注册函数
    return () => {
      this.callbacks = this.callbacks.filter((cb) => cb !== callback);
    };
  }

  /**
   * 手动触发权限刷新
   * 用于主动刷新权限（如某个标签页主动更新了权限）
   */
  triggerSync(event: 'update' | 'logout' | 'login' = 'update') {
    this.notifyCallbacks(event);
  }

  /**
   * 通知所有回调
   */
  private notifyCallbacks(event: 'update' | 'logout' | 'login') {
    this.callbacks.forEach((callback) => {
      try {
        callback(event);
      } catch (error) {
        console.error('Permission sync callback error:', error);
      }
    });
  }

  /**
   * 获取当前是否在监听
   */
  isActive(): boolean {
    return this.isListening;
  }
}

// 单例模式
export const permissionSync = new PermissionSyncManager();
