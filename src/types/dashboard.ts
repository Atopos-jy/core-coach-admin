/**
 * 仪表盘统计相关类型
 */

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
