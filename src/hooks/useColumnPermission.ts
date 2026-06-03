import type { ProColumns } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';

/**
 * 列权限过滤 hook
 * @param permissionMap 列 dataIndex → 权限 key 的映射
 * @returns filterColumns 函数，传入所有列定义，返回有权限的列
 *
 * @example
 * const filterColumns = useColumnPermission({
 *   status: 'admin:user:permission_status:read',
 *   tag_id: 'admin:user:member_tag:read',
 * });
 * const columns = filterColumns(allColumns);
 */
export function useColumnPermission(permissionMap: Record<string, string>) {
  const access = useAccess();

  const filterColumns = <T>(columns: ProColumns<T>[]): ProColumns<T>[] => {
    return columns.filter((col) => {
      const permission = permissionMap[col.dataIndex as string];
      if (!permission) return true;
      return access.hasPermission(permission);
    });
  };

  return { filterColumns };
}
