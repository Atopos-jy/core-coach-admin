/** 游戏信息 */
export interface GameInfo {
  id: number;
  name: string;
  age: number;
  gameType: string;
  status: 0 | 1;
  createdAt: string;
}

/** 游戏列表查询参数 */
export interface GameListParams {
  current?: number;
  pageSize?: number;
  name?: string;
  gameType?: string;
  status?: 0 | 1;
  createdAtRange?: [string, string];
}

/** 游戏列表响应 */
export interface GameListResponse {
  list: GameInfo[];
  total: number;
}

/** 游戏方案信息 */
export interface GamePlanInfo {
  id: number;
  record_id?: number;
  user_id: number;
  user_nick_name: string;
  game_name: string;
  game_type: string;
  age: number;
  music_url?: string;
  created_at?: string;
  is_admin_collected?: number;
  collection_time?: string;
}

/** 游戏方案列表查询参数 */
export interface GamePlanListParams {
  game_name?: string;
  game_type?: string;
  page?: number;
  page_size?: number;
}

/** 游戏方案列表响应 */
export interface GamePlanListResponse {
  list: GamePlanInfo[];
  total: number;
  page: number;
  page_size: number;
}

/** 游戏方案详情 */
export interface GamePlanDetail {
  id: number;
  user_id: string;
  user_nick_name: string;
  game_name: string;
  game_type: string;
  age: number;
  generated_content: string;
  music_url: string;
  created_at: string;
}

/** 管理员收藏详情 */
export interface AdminFavoriteDetail {
  id: number;
  record_id: number;
  user_id: string;
  user_nick_name: string;
  game_name: string;
  game_type: string;
  age: number;
  generated_content: string;
  music_url: string;
  source_type: string;
  collected_at: string;
}

/** 管理员收藏信息 */
export interface AdminFavoriteInfo {
  id: number;
  record_id: number;
  user_id: number;
  user_nick_name: string;
  game_name: string;
  game_type: string;
  age: number;
  source_type: 'admin_manual' | 'user_favorite';
  collected_at: string;
}

/** 管理员收藏列表查询参数 */
export interface AdminFavoriteListParams {
  page?: number;
  page_size?: number;
  game_name?: string;
  game_type?: string;
  source_type?: string;
}

/** 管理员收藏列表响应 */
export interface AdminFavoriteListResponse {
  list: AdminFavoriteInfo[];
  total: number;
  page: number;
  page_size: number;
}

/** 管理员收藏详情 */
export interface AdminFavoriteDetail {
  id: number;
  record_id: number;
  game_name: string;
  game_type: string;
  scene_template: string;
  age: number;
  generated_content: string;
  music_url: string;
  source_type: string;
  collected_at: string;
}
