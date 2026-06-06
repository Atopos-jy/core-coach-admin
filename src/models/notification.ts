import {
  clearAllNotifications,
  getNotifications,
  markAllNotificationsRead,
} from '@/services/center';
import type { CenterNotificationItem } from '@/types';
import { isLoggedIn } from '@/utils/auth';
import { message } from 'antd';
import { useCallback, useEffect, useState } from 'react';

const useNotificationModel = () => {
  const [notifications, setNotifications] = useState<CenterNotificationItem[]>(
    [],
  );
  const [loading, setLoading] = useState(false);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getNotifications();
      if (res?.list) {
        setNotifications(res.list);
      }
    } catch (error: any) {
      if (error?.message !== 'AUTH_REDIRECT') {
        console.error('获取消息列表失败:', error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn()) {
      fetchNotifications();
    }
  }, [fetchNotifications]);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const markSingleRead = async (id: number) => {
    try {
      await markAllNotificationsRead([id]);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n)),
      );
    } catch (error) {
      console.error('标记已读失败:', error);
    }
  };

  const markAllRead = async () => {
    try {
      const ids = notifications.filter((n) => !n.is_read).map((n) => n.id);
      if (ids.length === 0) return;
      await markAllNotificationsRead(ids);
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      message.success('已标记全部为已读');
    } catch (error) {
      console.error('标记已读失败:', error);
    }
  };

  const clearAll = async () => {
    try {
      const ids = notifications.map((n) => n.id);
      if (ids.length === 0) return;
      await clearAllNotifications(ids);
      setNotifications([]);
      message.success('已清空所有消息');
    } catch (error) {
      console.error('清空消息失败:', error);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markSingleRead,
    markAllRead,
    clearAll,
  };
};

export default useNotificationModel;
