import { LockOutlined, SafetyOutlined } from '@ant-design/icons';
import { message } from 'antd';
import React, { useState } from 'react';

export interface NotificationItem {
  id: number;
  type: string;
  title: string;
  content: string;
  time: string;
  read: boolean;
  icon: React.ReactNode;
  bgColor: string;
}

const initialNotifications: NotificationItem[] = [
  {
    id: 2,
    type: 'security',
    title: '安全提醒',
    content: '您在 2024-05-31 14:22 修改了登录密码',
    time: '1小时前',
    read: false,
    icon: React.createElement(SafetyOutlined, {
      style: { fontSize: 24, color: '#faad14' },
    }),
    bgColor: '#fffbe6',
  },
  {
    id: 4,
    type: 'security',
    title: '登录异常提醒',
    content: '检测到您的账号在新设备登录：Windows 10 - Chrome',
    time: '昨天 22:18',
    read: true,
    icon: React.createElement(LockOutlined, {
      style: { fontSize: 24, color: '#52c41a' },
    }),
    bgColor: '#f6ffed',
  },
];

const useNotificationModel = () => {
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    message.success('已标记全部为已读');
  };

  const clearAll = () => {
    setNotifications([]);
    message.success('已清空所有消息');
  };

  return {
    notifications,
    unreadCount,
    markAllRead,
    clearAll,
  };
};

export default useNotificationModel;
