export interface UserInfo {
  id: number;
  username: string;
  avatar?: string;
  nickname: string;
  phone: string;
  storeId?: number;
  storeName?: string;
  levelId: number;
  levelName: string;
  registerTime: string;
  lastLoginTime: string;
  status: number;
}

export interface CoachListParams {
  current?: number;
  pageSize?: number;
  nickname?: string;
  phone?: string;
  storeId?: number;
  levelId?: number;
  registerTimeRange?: [string, string];
}

export interface CoachListResponse {
  list: UserInfo[];
  total: number;
  current: number;
  pageSize: number;
}

export interface LevelInfo {
  id: number;
  name: string;
  weight: number;
  permissions: LevelPermissions;
  coachCount?: number;
  createTime?: string;
}

export interface LevelPermissions {
  dailyQA: number;
  hasGameCreation: boolean;
  hasVideoAnalysis: boolean;
  hasLessonPlan: boolean;
  hasGameMusic: boolean;
  hasImageGeneration: boolean;
  accessibleLibraries: string[];
  monthlyMusicLimit: number;
  monthlyImageLimit: number;
  [key: string]: any;
}

export interface LogInfo {
  id: number;
  operator: string;
  operatorId: number;
  actionType: string;
  targetType: string;
  targetName: string;
  detail: string;
  createTime: string;
}

export interface LogListParams {
  current?: number;
  pageSize?: number;
  actionType?: string;
  operator?: string;
  timeRange?: [string, string];
}

export interface AdminInfo {
  id: number;
  username: string;
  role: 'super' | 'normal';
  lastLoginIp?: string;
  lastLoginTime?: string;
  status: number;
  permissions?: string[];
}

export interface DashboardStats {
  totalCoaches: number;
  levelDistribution: { name: string; value: number }[];
  todayActive: number;
  coachCountByStore: { name: string; value: number }[];
}

export interface ApiResponse<T = any> {
  code: number;
  data: T;
  message: string;
  success: boolean;
}
