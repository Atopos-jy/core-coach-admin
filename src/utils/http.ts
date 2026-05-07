/**
 * HTTP 请求方法封装
 * 提供 GET、POST、PUT、DELETE 等常用方法
 */

import type { ApiResponse } from '@/types';
import type { AxiosRequestConfig } from 'axios';
import request from './request';

/**
 * 分页参数接口
 */
export interface PageParams {
  page: number;
  pageSize: number;
  [key: string]: any;
}

/**
 * 分页响应接口
 */
export interface PageResponse<T = any> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * HTTP 请求类
 */
class Http {
  /**
   * GET 请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   */
  get<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request
      .get<ApiResponse<T>>(url, { params, ...config })
      .then((res) => res.data.data);
  }

  /**
   * POST 请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   */
  post<T = any>(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request
      .post<ApiResponse<T>>(url, data, config)
      .then((res) => res.data.data);
  }

  /**
   * PUT 请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   */
  put<T = any>(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request
      .put<ApiResponse<T>>(url, data, config)
      .then((res) => res.data.data);
  }

  /**
   * DELETE 请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   */
  delete<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request
      .delete<ApiResponse<T>>(url, { params, ...config })
      .then((res) => res.data.data);
  }

  /**
   * PATCH 请求
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   */
  patch<T = any>(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request
      .patch<ApiResponse<T>>(url, data, config)
      .then((res) => res.data.data);
  }

  /**
   * 上传文件
   * @param url 请求地址
   * @param formData 表单数据
   * @param config 请求配置
   */
  upload<T = any>(
    url: string,
    formData: FormData,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request
      .post<ApiResponse<T>>(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        ...config,
      })
      .then((res) => res.data.data);
  }

  /**
   * 下载文件
   * @param url 请求地址
   * @param params 请求参数
   * @param filename 文件名
   * @param config 请求配置
   */
  async download(
    url: string,
    params?: Record<string, any>,
    filename?: string,
    config?: AxiosRequestConfig,
  ): Promise<void> {
    const response = await request.get<Blob>(url, {
      params,
      responseType: 'blob',
      ...config,
    });

    // 从响应头获取文件名
    const contentDisposition = response.headers['content-disposition'];
    let fileName = filename;
    if (!fileName && contentDisposition) {
      const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(
        contentDisposition,
      );
      if (matches && matches[1]) {
        fileName = decodeURIComponent(matches[1].replace(/['"]/g, ''));
      }
    }
    fileName = fileName || 'download';

    // 创建下载链接
    const blob = new Blob([response.data]);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }

  /**
   * 分页查询
   * @param url 请求地址
   * @param params 分页参数
   * @param config 请求配置
   */
  getPage<T = any>(
    url: string,
    params: PageParams,
    config?: AxiosRequestConfig,
  ): Promise<PageResponse<T>> {
    return this.get<PageResponse<T>>(url, params, config);
  }

  /**
   * 获取原始响应（包含 code、message、data）
   * @param url 请求地址
   * @param params 请求参数
   * @param config 请求配置
   */
  getRaw<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return request
      .get<ApiResponse<T>>(url, { params, ...config })
      .then((res) => res.data);
  }

  /**
   * POST 原始响应
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   */
  postRaw<T = any>(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return request
      .post<ApiResponse<T>>(url, data, config)
      .then((res) => res.data);
  }
}

/**
 * 导出 HTTP 实例
 */
export const http = new Http();

/**
 * 导出默认实例
 */
export default http;
