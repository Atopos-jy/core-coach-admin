/** 音乐信息 */
export interface MusicItem {
  id: number;
  music_name: string;
  music_url: string;
  duration: string;
  status: 0 | 1;
  created_at: string;
}

/** 音乐列表查询参数 */
export interface MusicListParams {
  page: number;
  size: number;
  music_name?: string;
  status?: number;
}

/** 音乐列表响应 */
export interface MusicListResponse {
  list: MusicItem[];
}

/** 上传音乐响应 */
export interface UploadMusicResponse {
  url: string;
  duration: string;
  file_name: string;
}

/** 创建音乐参数 */
export interface CreateMusicParams {
  music_name: string;
  music_url: string;
  duration: string;
  status: number;
}

/** 创建音乐响应 */
export interface CreateMusicResponse {
  id: number;
}
