/**
 * Axios 请求封装
 * 包含请求拦截器、响应拦截器、错误处理
 */

import type { ApiResponse } from '@/types';
import {
  getAccessToken,
  getIsRefreshing,
  getRefreshToken,
  redirectToLogin,
  refreshTokenAPI,
  setIsRefreshing,
  setTokens,
  TOKEN_CONFIG,
} from '@/utils/auth';
import { handleError } from '@/utils/error';
import { history } from '@umijs/max';
import { message } from 'antd';
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import axios from 'axios';

// API 配置
const getEnvValue = (key: string, defaultValue?: string): string => {
  const value = (process as any).env?.[key] ?? defaultValue ?? '';
  return value;
};

const API_CONFIG = {
  baseURL:
    getEnvValue('API_BASE_URL', '') + getEnvValue('API_PREFIX', '/api/v1'),
  timeout: Number(getEnvValue('API_TIMEOUT', '10000')),
};

const requestConfig: AxiosRequestConfig = {
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: { 'Content-Type': 'application/json' },
  transformRequest: [
    (data) => {
      if (data instanceof FormData) {
        return data;
      }
      if (data && typeof data === 'object') {
        return JSON.stringify(data);
      }
      return data;
    },
  ],
};

// Axios 实例
const service: AxiosInstance = axios.create(requestConfig);

// 防止并发刷新 token 的等待队列
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

/**
 * 尝试刷新 token 并重试原始请求
 */
async function handleTokenRefresh(
  originalRequest: InternalAxiosRequestConfig,
): Promise<AxiosResponse> {
  if (!getIsRefreshing()) {
    setIsRefreshing(true);

    return refreshTokenAPI()
      .then(({ accessToken, refreshToken: newRefreshToken, accessExpire }) => {
        setTokens(accessToken, newRefreshToken, accessExpire);
        processQueue(null, accessToken);

        if (originalRequest.headers) {
          originalRequest.headers[
            TOKEN_CONFIG.headerKey
          ] = `${TOKEN_CONFIG.prefix}${accessToken}`;
        }

        return service(originalRequest);
      })
      .catch((error) => {
        processQueue(error, null);
        redirectToLogin();
        return Promise.reject(error);
      })
      .finally(() => {
        setIsRefreshing(false);
      });
  }

  return new Promise((resolve, reject) => {
    failedQueue.push({ resolve, reject });
  }).then((token) => {
    if (originalRequest.headers) {
      originalRequest.headers[
        TOKEN_CONFIG.headerKey
      ] = `${TOKEN_CONFIG.prefix}${token}`;
    }
    return service(originalRequest);
  });
}

/**
 * 请求拦截器
 */
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers[TOKEN_CONFIG.headerKey] = `${TOKEN_CONFIG.prefix}${token}`;
    }
    return config;
  },
  (error) => {
    console.error('请求拦截器错误:', error);
    return Promise.reject(error);
  },
);

/**
 * 响应拦截器
 */
service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const { data, config } = response;

    // 文件下载直接返回
    if (config.responseType === 'blob') {
      return response;
    }

    const code = data.code ?? 200;

    // 成功（兼容 200 和 0，以及其他 2xx HTTP 状态码）
    if (
      code === 200 ||
      code === 0 ||
      (response.status >= 200 && response.status < 300)
    ) {
      return response;
    }

    // 401 尝试刷新 token（刷新接口自身的 401 不再重试，直接跳转登录）
    if (code === 401 && getRefreshToken() && !config._skipAuthRefresh) {
      return handleTokenRefresh(config);
    }

    // 401 且无 refresh token 或刷新接口本身 401，静默跳转登录
    if (code === 401) {
      redirectToLogin();
      return Promise.reject(new Error('AUTH_REDIRECT'));
    }

    // 403 无权限或业务禁止（优先显示后端返回的具体 message）
    if (code === 403) {
      const msg = data.message || '无权限访问该资源';
      message.error(msg);
      return Promise.reject(new Error(msg));
    }

    // 500 服务器错误
    if (code === 500) {
      message.error('服务器错误');
      history.push('/500');
      return Promise.reject(new Error('服务器错误'));
    }

    // 其他错误统一处理（400、422等）
    const errorMsg = data.message || '请求失败';
    console.error('API Error:', { code, message: errorMsg, data });
    message.error(errorMsg);
    return Promise.reject(new Error(errorMsg));
  },
  (error) => {
    // HTTP 401 尝试刷新 token（刷新接口自身的 401 不再重试，直接跳转登录）
    if (
      error.response?.status === 401 &&
      getRefreshToken() &&
      !error.config?._skipAuthRefresh
    ) {
      return handleTokenRefresh(error.config);
    }

    // HTTP 401 且无 refresh token 或刷新接口本身 401，静默跳转登录
    if (error.response?.status === 401) {
      redirectToLogin();
      return Promise.reject(new Error('AUTH_REDIRECT'));
    }

    // HTTP 403 无权限或业务禁止（优先显示后端返回的具体 message）
    if (error.response?.status === 403) {
      const msg = error.response?.data?.message || '无权限访问该资源';
      message.error(msg);
      return Promise.reject(new Error(msg));
    }

    // HTTP 500 服务器错误
    if (error.response?.status === 500) {
      message.error('服务器错误');
      history.push('/500');
      return Promise.reject(new Error('服务器错误'));
    }

    // 提取后端返回的 message
    const backendMessage = error.response?.data?.message;
    if (backendMessage) {
      message.error(backendMessage);
      return Promise.reject(new Error(backendMessage));
    }

    // 统一错误处理
    handleError(error);
    return Promise.reject(error);
  },
);

export default service;
