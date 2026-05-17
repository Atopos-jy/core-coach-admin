/**
 * 角色全局状态管理
 */
import { getRoleList } from '@/services/role';
import type { RoleInfo } from '@/types';
import { useState } from 'react';

export default function useRoleModel() {
  const [roleList, setRoleList] = useState<RoleInfo[]>([]);
  const [loading, setLoading] = useState(false);

  /**
   * 加载角色列表
   */
  const fetchRoleList = async () => {
    if (roleList.length > 0) {
      // 如果已经加载过，直接返回
      return roleList;
    }

    setLoading(true);
    try {
      const res = await getRoleList({ current: 1, pageSize: 100 });
      const list = res.list || [];
      setRoleList(list);
      return list;
    } catch (error) {
      console.error('加载角色列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 刷新角色列表
   */
  const refreshRoleList = async () => {
    setLoading(true);
    try {
      const res = await getRoleList({ current: 1, pageSize: 100 });
      const list = res.list || [];
      setRoleList(list);
      return list;
    } catch (error) {
      console.error('刷新角色列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 清空角色列表
   */
  const clearRoleList = () => {
    setRoleList([]);
  };

  /**
   * 获取启用的角色列表
   */
  const getActiveRoles = () => {
    return roleList.filter((role) => role.status === 1);
  };

  return {
    roleList,
    loading,
    fetchRoleList,
    refreshRoleList,
    clearRoleList,
    getActiveRoles,
  };
}
