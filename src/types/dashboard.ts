// src/types/dashboard.ts

export interface DashboardStats {
  totalCoaches: number;
  levelDistribution: { name: string; value: number }[];
  todayActive: number;
  coachCountByStore: { name: string; value: number }[];
}
export interface QuickAction {
  icon: React.ReactNode;
  title: string;
  value: string;
  path: string;
}
export interface TimelineItem {
  event: string;
  time: string;
}
// 2. 新增：API 响应结构类型 (假设后端返回格式如下)
export interface ApiResponse<T> {
  code: number;
  data: T;
  message?: string;
}
// 3. 为了方便使用，可以导出一个组合类型
export type DashboardStatsResponse = ApiResponse<DashboardStats>;
export type DashboardTimelineResponse = ApiResponse<TimelineItem[]>;
export type DashboardQuickActionsResponse = ApiResponse<QuickAction[]>;
