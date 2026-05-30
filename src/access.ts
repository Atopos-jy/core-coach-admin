import { getUserInfo } from '@/utils/storage';

export default () => {
  const userInfo = getUserInfo<{ permissions?: string[] }>();
  const permissions = userInfo?.permissions || [];

  const permissionSet = new Set(permissions);

  return {
    permissionSet,
    hasPermission: (key: string) => permissionSet.has(key),
  };
};
