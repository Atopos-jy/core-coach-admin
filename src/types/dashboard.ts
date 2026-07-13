/** 数据看板统计 */
export interface DashboardStats {
  coach_count: number;
  today_active: number;
  paid_member_count: number;
  new_users_today: number;
}

/** 快捷操作 */
export interface QuickAction {
  icon: React.ReactNode;
  title: string;
  value: string;
  path: string;
}

/** 时间线项目 */
export interface TimelineItem {
  event: string;
  time: string;
  state: string;
  username: string;
  avatar: string;
}
