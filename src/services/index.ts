/**
 * API 服务统一导出
 */

// HTTP 请求工具
export { http } from './request';
export type { PageParams, PageResponse } from './request';

// 认证相关 API
export {
  createAdmin,
  deleteAdmin,
  getAdminList,
  getCaptcha,
  getSystemConfig,
  login,
  resetAdminPassword,
  updateAdmin,
  updateSystemConfig,
} from './auth';

export { getDashboardStats, getDashboardTimeline } from './dashboard';

// 用户相关 API
export {
  batchUpdateCoachLevel,
  exportCoachList,
  getCoachDetail,
  getCoachList,
  updateCoachInfo,
  updateCoachLevel,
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
