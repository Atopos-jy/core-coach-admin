/**
 * 用户管理全局状态
 */

import {
  batchUpdateUserStatus,
  deleteUser,
  getUserList,
  updateUser,
} from '@/services/user';
import type { UserItem, UserListParams } from '@/types';
import { message } from 'antd';
import { useState } from 'react';

const useUserModel = () => {
  const [userList, setUserList] = useState<UserItem[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);

  const fetchUserList = async (params: UserListParams) => {
    setListLoading(true);
    try {
      const res = await getUserList(params);
      setUserList(res.list || []);
      setTotal(res.total || 0);
      return { data: res.list || [], total: res.total || 0 };
    } catch {
      return { data: [], total: 0 };
    } finally {
      setListLoading(false);
    }
  };

  const updateUserPermissionStatus = async (userId: number, status: 0 | 1) => {
    await batchUpdateUserStatus({ ids: [userId], status });
    setUserList((prevList) =>
      prevList.map((user) =>
        user.id === userId
          ? { ...user, status, tag_id: status === 0 ? 1 : user.tag_id }
          : user,
      ),
    );
    message.success(status === 1 ? '用户权限已启用' : '用户权限已禁用');
  };

  const batchUpdateUserPermissionStatus = async (
    userIds: number[],
    status: 0 | 1,
  ) => {
    const res = await batchUpdateUserStatus({ ids: userIds, status });
    setUserList((prevList) =>
      prevList.map((user) =>
        userIds.includes(user.id)
          ? { ...user, status, tag_id: status === 0 ? 1 : user.tag_id }
          : user,
      ),
    );
    if (res.fail_count > 0) {
      message.warning(
        `成功 ${res.success_count} 个，失败 ${res.fail_count} 个`,
      );
    } else {
      message.success(`批量修改成功，共 ${res.success_count} 个`);
    }
  };

  const updateUserInfo = async (
    id: number,
    data: { tag_id: number; max_login_count: number },
  ) => {
    await updateUser(id, data);
    setUserList((prevList) =>
      prevList.map((user) => (user.id === id ? { ...user, ...data } : user)),
    );
    message.success('用户信息更新成功');
  };

  const removeUser = async (userId: number) => {
    await deleteUser(userId);
    setUserList((prevList) => prevList.filter((user) => user.id !== userId));
    setTotal((prev) => Math.max(0, prev - 1));
    message.success('用户删除成功');
  };

  const getUserById = (userId: number): UserItem | undefined => {
    return userList.find((user) => user.id === userId);
  };

  return {
    userList,
    total,
    listLoading,
    fetchUserList,
    updateUserPermissionStatus,
    batchUpdateUserPermissionStatus,
    updateUserInfo,
    removeUser,
    getUserById,
  };
};

export default useUserModel;
