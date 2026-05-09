// src/services/dashboard.ts
import type { DashboardStats, TimelineItem } from '@/types/dashboard';
import { request } from '@umijs/max';

/**
 * 获取仪表盘统计数据
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    // 发起请求，Umi 的 request 会自动处理 JSON 响应
    const res = await request('/api/dashboard/stats', {
      method: 'GET',
    });

    // 根据你的 Mock 和类型定义，后端返回的是 { code, data, message } 结构
    // 所以我们需要返回 res.data
    if (res && res.data) {
      return res.data;
    }

    // 兜底处理
    return {} as DashboardStats;
  } catch (error) {
    console.error('获取统计数据失败:', error);
    return {} as DashboardStats;
  }
}

/**
 * 获取仪表盘时间轴数据
 */
export async function getDashboardTimeline(): Promise<TimelineItem[]> {
  try {
    // 发起请求
    const res = await request('/api/dashboard/timeline', {
      method: 'GET',
    });

    // 调试日志
    console.log('【时间轴接口原始返回】', res);

    // 根据你的 Mock 文件，返回的是 { code: 200, data: [...] } 格式
    // 所以我们需要提取 res.data
    if (res && res.data && Array.isArray(res.data)) {
      return res.data;
    }

    // 如果直接返回数组（某些情况下），也做兼容处理
    if (Array.isArray(res)) {
      return res;
    }

    // 兜底，始终返回数组
    return [];
  } catch (error) {
    console.error('获取时间轴数据失败:', error);
    return [];
  }
}
