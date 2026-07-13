/**
 * 请求错误处理工具
 */

import { history } from '@umijs/max';
import { message } from 'antd';
import type { AxiosError } from 'axios';

/**
 * HTTP 错误码映射
 */
export const HTTP_ERROR_MAP: Record<number, string> = {
  400: '请求参数错误',
  401: '登录已过期，请重新登录',
  403: '没有权限访问该资源',
  404: '请求的资源不存在',
  405: '请求方法不允许',
  408: '请求超时',
  500: '服务器错误，请稍后重试',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时',
};

/**
 * 业务错误码映射（根据实际业务调整）
 */
export const BUSINESS_ERROR_MAP: Record<number, string> = {
  1001: '用户名或密码错误',
  1002: '用户已被禁用',
  1003: '验证码错误',
  1004: '验证码已过期',
  2001: '数据不存在',
  2002: '数据已存在',
  2003: '数据已被删除',
  3001: '文件上传失败',
  3002: '文件格式不支持',
  3003: '文件大小超出限制',
};

/**
 * 处理 HTTP 错误
 * @param status HTTP 状态码
 * @param defaultMessage 默认错误信息
 */
export function handleHttpError(status: number, defaultMessage?: string): void {
  const errorMessage = HTTP_ERROR_MAP[status] || defaultMessage || '请求失败';
  message.error(errorMessage);
}

/**
 * 处理业务错误
 * @param code 业务错误码
 * @param defaultMessage 默认错误信息
 */
export function handleBusinessError(
  code: number,
  defaultMessage?: string,
): void {
  const errorMessage = BUSINESS_ERROR_MAP[code] || defaultMessage || '操作失败';
  message.error(errorMessage);
}

/**
 * 处理网络错误
 */
export function handleNetworkError(): void {
  if (!window.navigator.onLine) {
    message.error('网络连接失败，请检查网络');
  } else {
    message.error('网络异常，请稍后重试');
  }
}

/**
 * 处理超时错误
 */
export function handleTimeoutError(): void {
  message.error('请求超时，请稍后重试');
}

/**
 * 统一错误处理
 * @param error 错误对象
 * @param options 配置选项
 */
export function handleError(
  error: any,
  options?: {
    /** 是否显示错误提示 */
    showMessage?: boolean;
    /** 401 时是否自动跳转登录 */
    autoRedirect?: boolean;
  },
): void {
  const { showMessage = true, autoRedirect = true } = options || {};

  console.error('请求错误:', error);

  if (!showMessage) return;

  // Axios 错误
  if (error?.isAxiosError) {
    const axiosError = error as AxiosError;

    // 请求超时
    if (
      axiosError.code === 'ECONNABORTED' ||
      axiosError.message?.includes('timeout')
    ) {
      handleTimeoutError();
      return;
    }

    // 网络错误
    if (!axiosError.response) {
      handleNetworkError();
      return;
    }

    // HTTP 错误
    const status = axiosError.response.status;
    handleHttpError(status);

    // 401 自动跳转登录
    if (status === 401 && autoRedirect) {
      const { redirectToLogin } = require('@/utils/auth');
      redirectToLogin();
    }

    // 403 跳转无权限页面
    if (status === 403) {
      history.push('/403');
    }

    // 500 跳转服务器错误页面
    if (status === 500) {
      history.push('/500');
    }

    return;
  }

  // 业务错误
  if (error?.code) {
    handleBusinessError(error.code, error.message);
    return;
  }

  // 其他错误
  message.error(error?.message || '操作失败');
}
