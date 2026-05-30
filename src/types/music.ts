/**
 * 音乐相关类型定义
 */

/**
 * 音乐信息
 */
export interface MusicItem {
  /** ID 编号 */
  id: number;
  /** 音乐名称 */
  music_name: string;
  /** 音乐文件路径 */
  music_url: string;
  /** 时长 (例如: 3:14) */
  duration: string;
  /** 状态 (0-禁用 1-启用) */
  status: 0 | 1;
  /** 创建时间 */
  created_at: string;
}

/**
 * 音乐列表查询参数
 */
export interface MusicListParams {
  /** 页码，默认 1 */
  page: number;
  /** 每页条数，最小5，最多100 */
  size: number;
  /** 名称，用于模糊搜索 */
  music_name?: string;
  /** 状态筛选，1启用 0禁用 */
  status?: number;
}

/**
 * 音乐列表响应
 */
export interface MusicListResponse {
  list: MusicItem[];
}

/**
 * 上传音乐文件响应
 */
export interface UploadMusicResponse {
  /** 文件访问URL */
  url: string;
  /** 音乐时长 (例如: 4:56) */
  duration: string;
  /** 文件名（不含扩展名） */
  file_name: string;
}

/**
 * 新增音乐参数
 */
export interface CreateMusicParams {
  /** 音乐名 */
  music_name: string;
  /** 文件路径（upload接口返回的url） */
  music_url: string;
  /** 音乐时长（upload接口返回的duration） */
  duration: string;
  /** 状态 */
  status: number;
}

/**
 * 新增音乐响应
 */
export interface CreateMusicResponse {
  /** 新建音乐的ID */
  id: number;
}
