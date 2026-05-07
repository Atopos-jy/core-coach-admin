/**
 * 请求服务入口
 * 统一导出 http 实例，供其他 service 文件使用
 */

export { http } from '@/utils/http';
export type { PageParams, PageResponse } from '@/utils/http';

/**
 * 默认导出 http 实例
 */
export { http as default } from '@/utils/http';
