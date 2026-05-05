/**
 * Axios 请求封装
 * 包含请求拦截器、响应拦截器、错误处理
 */

import {
  getToken,
  redirectToLogin,
  requestConfig,
  TOKEN_CONFIG,
} from '@/config/request';
import type { ApiResponse } from '@/types';
import { handleBusinessError, handleError } from '@/utils/error';
import type {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import axios from 'axios';

/**
 * 创建 Axios 实例
 */
const service: AxiosInstance = axios.create(requestConfig);

/**
 * 请求拦截器
 */
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 添加 Token
    const token = getToken();
    if (token && config.headers) {
      config.headers[TOKEN_CONFIG.headerKey] = `${TOKEN_CONFIG.prefix}${token}`;
    }

    // 添加时间戳防止缓存（GET 请求，可选）
    // if (config.method === 'get') {
    //   config.params = {
    //     ...config.params,
    //     _t: Date.now(),
    //   }
    // }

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

    // 如果是下载文件，直接返回
    if (config.responseType === 'blob') {
      return response;
    }

    // 根据后端返回的状态码进行处理
    const code = data.code ?? 200;

    // 成功
    if (code === 200 || code === 0) {
      return response;
    }

    // Token 过期或无效
    if (code === 401) {
      handleBusinessError(401, '登录已过期，请重新登录');
      redirectToLogin();
      return Promise.reject(new Error(data.message || '登录已过期'));
    }

    // 无权限
    if (code === 403) {
      handleBusinessError(403, '没有权限访问该资源');
      return Promise.reject(new Error(data.message || '没有权限'));
    }

    // 其他业务错误
    handleBusinessError(code, data.message || '请求失败');
    return Promise.reject(new Error(data.message || '请求失败'));
  },
  (error) => {
    handleError(error);
    return Promise.reject(error);
  },
);

/**
 * 导出 Axios 实例
 */
export default service;
