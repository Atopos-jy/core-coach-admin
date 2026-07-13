import {
  createAction,
  deleteAction,
  getActionList,
  updateAction,
} from '@/services/action';
import type {
  ActionInfo,
  ActionListParams,
  CreateActionParams,
} from '@/types/action';
import { useState } from 'react';

export type { ActionInfo };

const useActionModel = () => {
  const [actionList, setActionList] = useState<ActionInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<ActionInfo | null>(null);

  /** 获取动作列表 */
  const fetchActionList = async (params?: {
    current?: number;
    pageSize?: number;
    action_name?: string;
    status?: number;
  }) => {
    setListLoading(true);
    try {
      const queryParams: ActionListParams = {
        page: params?.current || 1,
        page_size: params?.pageSize || 10,
      };
      if (params?.action_name) queryParams.action_name = params.action_name;
      if (params?.status !== undefined) queryParams.status = params.status;

      const res = await getActionList(queryParams);
      setActionList(res.list);
      setTotal(res.total);
      return {
        data: res.list,
        total: res.total,
      };
    } finally {
      setListLoading(false);
    }
  };

  /** 新增动作 */
  const addAction = async (data: CreateActionParams) => {
    const res = await createAction(data);
    setActionList((prev) => [res as ActionInfo, ...prev]);
    setTotal((prev) => prev + 1);
  };

  /** 更新动作 */
  const editAction = async (data: Partial<ActionInfo> & { id: number }) => {
    const { id, ...body } = data;
    await updateAction(id, body);
    setActionList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...data } : a)),
    );
  };

  /** 删除动作 */
  const removeAction = async (id: number) => {
    await deleteAction(id);
    setActionList((prev) => prev.filter((a) => a.id !== id));
    setTotal((prev) => Math.max(0, prev - 1));
  };

  /** 打开新建弹窗 */
  const openAddModal = () => {
    setSelectedRecord(null);
    setEditModalVisible(true);
  };

  /** 打开编辑弹窗，直接传入行数据 */
  const openEditModal = (record: ActionInfo) => {
    setSelectedRecord(record);
    setEditModalVisible(true);
  };

  /** 关闭弹窗 */
  const closeModal = () => {
    setEditModalVisible(false);
    setSelectedRecord(null);
  };

  return {
    actionList,
    total,
    listLoading,
    editModalVisible,
    selectedRecord,
    fetchActionList,
    addAction,
    editAction,
    removeAction,
    openAddModal,
    openEditModal,
    closeModal,
  };
};

export default useActionModel;
