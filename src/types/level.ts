/**
 * 会员等级、权限相关类型
 */

export interface LevelPermissions {
  dailyQA: number;
  hasGameCreation: boolean;
  hasVideoAnalysis: boolean;
  hasLessonPlan: boolean;
  hasGameMusic: boolean;
  hasImageGeneration: boolean;
  accessibleLibraries: string[];
  monthlyMusicLimit: number;
  monthlyImageLimit: number;
  [key: string]: any;
}

export interface LevelInfo {
  id: number;
  name: string;
  weight: number;
  permissions: LevelPermissions;
  coachCount?: number;
  createTime?: string;
}
