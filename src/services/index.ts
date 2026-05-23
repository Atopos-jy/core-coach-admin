/**
 * API 服务统一导出
 */

// HTTP 请求工具
export { http } from './request';
export type { PageParams, PageResponse } from './request';

// 认证相关 API
export {
  forgotPassword,
  getCaptcha,
  login,
  logout,
  sendEmailCode,
} from './login';

// 管理员相关 API
export {
  createAdmin,
  deleteAdmin,
  getAdminList,
  getSystemConfig,
  resetAdminPassword,
  updateAdmin,
  updateSystemConfig,
} from './admin';

// API 权限相关 API
export {
  createApiPermission,
  deleteApiPermission,
  getApiPermissionAuthList,
  getApiPermissionDetail,
  getApiPermissionList,
  updateApiPermission,
} from './apiPermission';

export { getDashboardStats, getDashboardTimeline } from './dashboard';

// 用户相关 API
export {
  batchUpdateUserStatus,
  deleteUser,
  getUserDetail,
  getUserList,
  updateUser,
} from './user';

// 等级相关 API
export {
  createLevel,
  deleteLevel,
  getLevelList,
  updateLevel,
  updateLevelOrder,
} from './level';

// 日志相关 API
export { exportLogList, getLogList } from './log';

// 音乐相关 API
export {
  batchDeleteMusic,
  createMusic,
  deleteMusic,
  getMusicList,
  updateMusic,
  updateMusicStatus,
} from './music';

// 菜单相关 API
export {
  createMenu,
  deleteMenu,
  getMenuTree,
  updateMenu,
  updateMenuSort,
} from './menu';

// 角色相关 API
export {
  batchDeleteRole,
  createRole,
  deleteRole,
  exportRole,
  getRoleList,
  updateRole,
  updateRoleStatus,
} from './role';
