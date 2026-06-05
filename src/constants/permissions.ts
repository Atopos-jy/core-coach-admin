/**
 * 权限常量定义
 * 避免字符串硬编码，提供类型安全的权限检查
 */

/** 仪表板权限 */
export const DASHBOARD_PERMISSIONS = {
  STATS: 'admin:dashboard:stats',
  TIMELINE: 'admin:dashboard:timeline',
} as const;

/** 用户管理权限 */
export const USER_PERMISSIONS = {
  LIST: 'admin:user:list',
  DETAIL: 'admin:user:detail',
  CREATE: 'admin:user:create',
  UPDATE: 'admin:user:update',
  DELETE: 'admin:user:delete',
  STATUS: 'admin:user:status',
} as const;

/** 标签管理权限 */
export const TAG_PERMISSIONS = {
  LIST: 'admin:tag:list',
  CREATE: 'admin:tag:create',
  UPDATE: 'admin:tag:update',
  DELETE: 'admin:tag:delete',
  STATUS: 'admin:tag:status',
  TRANSFER: 'admin:tag:transfer',
} as const;

/** 技能管理权限 */
export const FLOW_PERMISSIONS = {
  LIST: 'admin:flow:list',
  DETAIL: 'admin:flow:detail',
  CREATE: 'admin:flow:create',
  UPDATE: 'admin:flow:update',
  DELETE: 'admin:flow:delete',
  STATUS: 'admin:flow:status',
} as const;

/** 动作库管理权限 */
export const ACTION_PERMISSIONS = {
  LIST: 'admin:action:list',
  CREATE: 'admin:action:create',
  UPDATE: 'admin:action:update',
  DELETE: 'admin:action:delete',
  STATUS: 'admin:action:status',
  UPLOAD: 'admin:action:upload',
} as const;

/** 游戏收藏权限 */
export const GAME_FAVORITE_PERMISSIONS = {
  LIST: 'admin:game-favorite:list',
  DETAIL: 'admin:game-favorite:detail',
  DELETE: 'admin:game-favorite:delete',
  BATCH_DELETE: 'admin:game-favorite:batch-delete',
  EXPORT: 'admin:game-favorite:export',
} as const;

/** 游戏权限 */
export const GAME_PERMISSIONS = {
  LIST: 'admin:game:list',
  DETAIL: 'admin:game:detail',
  DELETE: 'admin:game:delete',
  BATCH_DELETE: 'admin:game:batch-delete',
  EXPORT: 'admin:game:export',
  FAVORITE: 'admin:game:favorite',
  BATCH_FAVORITE: 'admin:game:batch-favorite',
} as const;

/** 游戏属性权限 */
export const GAME_PROPERTY_PERMISSIONS = {
  LIST: 'admin:game-property:list',
  DETAIL: 'admin:game-property:detail',
  CREATE: 'admin:game-property:create',
  UPDATE: 'admin:game-property:update',
  DELETE: 'admin:game-property:delete',
  STATUS: 'admin:game-property:status',
} as const;

/** 音乐管理权限 */
export const MUSIC_PERMISSIONS = {
  LIST: 'admin:music:list',
  CREATE: 'admin:music:create',
  UPDATE: 'admin:music:update',
  DELETE: 'admin:music:delete',
  STATUS: 'admin:music:status',
  UPLOAD: 'admin:music:upload',
} as const;

/** 操作日志权限 */
export const LOG_PERMISSIONS = {
  LIST: 'admin:log:list',
  EXPORT: 'admin:log:export',
} as const;

/** 管理员权限 */
export const ADMIN_PERMISSIONS = {
  LIST: 'admin:admin:list',
  CREATE: 'admin:admin:create',
  UPDATE: 'admin:admin:update',
  DELETE: 'admin:admin:delete',
  STATUS: 'admin:admin:status',
} as const;

/** 角色管理权限 */
export const ROLE_PERMISSIONS = {
  LIST: 'admin:role:list',
  CREATE: 'admin:role:create',
  UPDATE: 'admin:role:update',
  DELETE: 'admin:role:delete',
  STATUS: 'admin:role:status',
  AUTH: 'admin:role:auth',
} as const;

/** 菜单管理权限 */
export const MENU_PERMISSIONS = {
  TREE: 'admin:menu:tree',
  CREATE: 'admin:menu:create',
  UPDATE: 'admin:menu:update',
  DELETE: 'admin:menu:delete',
  STATUS: 'admin:menu:status',
  PERMISSIONS: 'admin:menu:permissions',
} as const;

/** API权限管理权限 */
export const PERMISSION_PERMISSIONS = {
  LIST: 'admin:permission:list',
  CREATE: 'admin:permission:create',
  UPDATE: 'admin:permission:update',
  DELETE: 'admin:permission:delete',
  AUTH_LIST: 'admin:permission:auth-list',
} as const;

/**
 * 所有权限集合
 * 用于权限验证、枚举等
 */
export const ALL_PERMISSIONS = {
  ...DASHBOARD_PERMISSIONS,
  ...USER_PERMISSIONS,
  ...TAG_PERMISSIONS,
  ...FLOW_PERMISSIONS,
  ...ACTION_PERMISSIONS,
  ...GAME_FAVORITE_PERMISSIONS,
  ...GAME_PERMISSIONS,
  ...GAME_PROPERTY_PERMISSIONS,
  ...MUSIC_PERMISSIONS,
  ...LOG_PERMISSIONS,
  ...ADMIN_PERMISSIONS,
  ...ROLE_PERMISSIONS,
  ...MENU_PERMISSIONS,
  ...PERMISSION_PERMISSIONS,
} as const;

/** 权限类型 */
export type PermissionKey = typeof ALL_PERMISSIONS[keyof typeof ALL_PERMISSIONS];
