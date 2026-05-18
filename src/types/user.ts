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
  tagId?: number; // 会员标签ID（单个）
  maxDevices?: number; // 最大登录设备数
  registerTime: string;
  lastLoginTime: string;
  createdAt?: string; // 创建时间
  status: number; // 状态：0-禁用，1-启用
  tagStatus?: number; // 关联标签的状态（冗余字段，用于快速判断）
}

export interface AdminInfo {
  id: number;
  username: string;
  nickname: string; // 昵称
  realName: string; // 真实姓名
  avatar?: string; // 头像
  email: string; // 邮箱
  role: 'super' | 'normal';
  lastLoginIp?: string;
  lastLoginTime?: string;
  createTime?: string; // 创建时间
  status: number;
  permissions?: string[];
}

/**
 * 会员标签相关类型
 */
export interface TagInfo {
  id: number;
  name: string;
  code: string;
  color: string;
  status: number; // 0-禁用，1-启用
  isDefault?: boolean; // 是否为默认标签
  createdAt: string;
  updatedAt: string;
  features?: string[]; // 绑定的小程序功能
  userCount?: number; // 关联的用户数量
}
