// src/services/dashboard.ts
import type { DashboardStats, TimelineItem } from '@/types/dashboard';
import { request } from '@umijs/max';

// 定义获取统计数据的函数
export async function getDashboardStats() {
  // 这里的 '/api/dashboard/stats' 是接口地址
  // Umi 的 request 会自动处理泛型，这里我们告诉它返回的数据主体是 DashboardStats
  return request<DashboardStats>('/api/dashboard/stats', {
    method: 'GET',
  });
}

// ✅ 新增：获取时间轴数据
export async function getDashboardTimeline() {
  const response = await request<{ data: TimelineItem[] }>(
    '/api/dashboard/timeline',
    {
      method: 'GET',
    },
  );
  return response.data; // ✅ 返回真正的数据数组
}
