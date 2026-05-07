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
  registerTime: string;
  lastLoginTime: string;
  status: number;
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
