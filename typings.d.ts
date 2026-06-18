import '@umijs/max/typings';
import 'axios';

declare module 'axios' {
  interface AxiosRequestConfig {
    /** 标记为刷新 token 的请求，响应拦截器遇到 401 时不再触发自动刷新，避免死循环 */
    _skipAuthRefresh?: boolean;
  }
}
