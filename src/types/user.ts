/**
 * 用户、管理员相关类型
 */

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
  tags?: string[]; // 会员标签
  registerTime: string;
  lastLoginTime: string;
  createdAt?: string; // 创建时间
  status: number; // 状态：0-禁用，1-启用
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
