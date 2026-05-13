/**
 * 认证工具函数
 */

import { logout } from '@/services/login';
import { history } from '@umijs/max';
import { message } from 'antd';

/**
 * 退出登录
 */
export const handleLogout = async () => {
  try {
    // 调用退出API（如果有后端接口）
    await logout();
  } catch (error) {
    // 即使API调用失败，也继续执行本地清理
    console.warn('退出API调用失败，继续执行本地清理');
  } finally {
    // 清除本地存储
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');

    // 显示退出成功消息
    message.success('已退出登录');

    // 跳转到登录页
    history.push('/login');
  }
};

/**
 * 检查是否已登录
 */
export const isLoggedIn = (): boolean => {
  const token = localStorage.getItem('token');
  return !!token;
};

/**
 * 获取当前用户信息
 */
export const getCurrentUser = () => {
  const userInfoStr = localStorage.getItem('userInfo');
  if (!userInfoStr) return null;

  try {
    return JSON.parse(userInfoStr);
  } catch (error) {
    console.error('解析用户信息失败:', error);
    return null;
  }
};

/**
 * 获取token
 */
export const getToken = (): string | null => {
  return localStorage.getItem('token');
};
