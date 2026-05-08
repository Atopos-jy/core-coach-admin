/**
 * 音乐管理相关类型
 */

export interface MusicInfo {
  id: number;
  name: string;
  type: string;
  duration: number;
  size: string;
  url: string;
  status: number;
  createTime: string;
  updateTime: string;
}

export interface MusicListParams {
  current?: number;
  pageSize?: number;
  name?: string;
  type?: string;
  status?: number;
}
