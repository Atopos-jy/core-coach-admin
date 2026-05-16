/**
 * 动作管理全局状态
 *
 * 职责：
 * - 动作列表的增删改查
 * - 弹窗开关与当前编辑的 actionId
 *
 * 不在此处管理：
 * - 弹窗内部表单字段（由 Form 自己管理）
 */

import { useState } from 'react';

/** 动作信息 */
export interface ActionInfo {
  id: number;
  name: string;
  image: string;
  qrcode: string;
  status: number; // 0-禁用，1-启用
  createdAt: string;
  updatedAt: string;
}

/** Mock 动作数据 */
const MOCK_ACTIONS: ActionInfo[] = [
  {
    id: 1,
    name: '投篮',
    image: 'https://via.placeholder.com/80x80/1677ff/fff?text=投篮',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 1,
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
  },
  {
    id: 2,
    name: '运球',
    image: 'https://via.placeholder.com/80x80/fa8c16/fff?text=运球',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 1,
    createdAt: '2024-01-02 00:00:00',
    updatedAt: '2024-01-02 00:00:00',
  },
  {
    id: 3,
    name: '传球',
    image: 'https://via.placeholder.com/80x80/722ed1/fff?text=传球',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 1,
    createdAt: '2024-01-03 00:00:00',
    updatedAt: '2024-01-03 00:00:00',
  },
  {
    id: 4,
    name: '防守',
    image: 'https://via.placeholder.com/80x80/13c2c2/fff?text=防守',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 0,
    createdAt: '2024-01-04 00:00:00',
    updatedAt: '2024-01-04 00:00:00',
  },
  {
    id: 5,
    name: '上篮',
    image: 'https://via.placeholder.com/80x80/ff4d4f/fff?text=上篮',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 1,
    createdAt: '2024-01-05 00:00:00',
    updatedAt: '2024-01-05 00:00:00',
  },
  {
    id: 6,
    name: '罚球',
    image: 'https://via.placeholder.com/80x80/8c8c8c/fff?text=罚球',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 1,
    createdAt: '2024-01-06 00:00:00',
    updatedAt: '2024-01-06 00:00:00',
  },
  {
    id: 7,
    name: '抢断',
    image: 'https://via.placeholder.com/80x80/eb2f96/fff?text=抢断',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 1,
    createdAt: '2024-01-07 00:00:00',
    updatedAt: '2024-01-07 00:00:00',
  },
  {
    id: 8,
    name: '盖帽',
    image: 'https://via.placeholder.com/80x80/fadb14/fff?text=盖帽',
    qrcode: 'https://via.placeholder.com/80x80/52c41a/fff?text=QR',
    status: 0,
    createdAt: '2024-01-08 00:00:00',
    updatedAt: '2024-01-08 00:00:00',
  },
];

const useActionModel = () => {
  // ── 列表状态 ──────────────────────────────────────────────
  const [actionList, setActionList] = useState<ActionInfo[]>(MOCK_ACTIONS);
  const [total, setTotal] = useState(MOCK_ACTIONS.length);
  const [listLoading, setListLoading] = useState(false);

  // ── 弹窗状态 ──────────────────────────────────────────────
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedActionId, setSelectedActionId] = useState<number | null>(null);

  // ── 列表操作 ──────────────────────────────────────────────

  /** 获取动作列表 */
  const fetchActionList = async (params?: {
    current?: number;
    pageSize?: number;
    name?: string;
    status?: number;
  }) => {
    setListLoading(true);
    try {
      let filtered = [...actionList];

      if (params?.name) {
        filtered = filtered.filter((a) => a.name.includes(params.name!));
      }
      if (params?.status !== undefined) {
        filtered = filtered.filter((a) => a.status === params.status);
      }

      const current = params?.current || 1;
      const pageSize = params?.pageSize || 10;
      const start = (current - 1) * pageSize;
      const end = start + pageSize;

      setTotal(filtered.length);

      return {
        data: filtered.slice(start, end),
        total: filtered.length,
      };
    } finally {
      setListLoading(false);
    }
  };

  /** 获取动作详情 */
  const fetchActionDetail = async (id: number) => {
    return actionList.find((a) => a.id === id) || null;
  };

  /** 新增动作 */
  const addAction = async (
    data: Omit<ActionInfo, 'id' | 'createdAt' | 'updatedAt'>,
  ) => {
    const newAction: ActionInfo = {
      ...data,
      id: Math.max(...actionList.map((a) => a.id), 0) + 1,
      createdAt: new Date().toLocaleString('zh-CN'),
      updatedAt: new Date().toLocaleString('zh-CN'),
    };
    setActionList([...actionList, newAction]);
    setTotal(total + 1);
  };

  /** 更新动作 */
  const editAction = async (data: Partial<ActionInfo> & { id: number }) => {
    setActionList(
      actionList.map((a) =>
        a.id === data.id
          ? { ...a, ...data, updatedAt: new Date().toLocaleString('zh-CN') }
          : a,
      ),
    );
  };

  /** 删除动作 */
  const removeAction = async (id: number) => {
    setActionList(actionList.filter((a) => a.id !== id));
    setTotal(total - 1);
  };

  // ── 弹窗操作 ──────────────────────────────────────────────

  /** 打开新建弹窗 */
  const openAddModal = () => {
    setSelectedActionId(null);
    setEditModalVisible(true);
  };

  /** 打开编辑弹窗 */
  const openEditModal = (actionId: number) => {
    setSelectedActionId(actionId);
    setEditModalVisible(true);
  };

  /** 关闭弹窗 */
  const closeModal = () => {
    setEditModalVisible(false);
    setSelectedActionId(null);
  };

  return {
    // 列表数据
    actionList,
    total,
    listLoading,
    // 弹窗状态
    editModalVisible,
    selectedActionId,
    // 列表操作
    fetchActionList,
    fetchActionDetail,
    addAction,
    editAction,
    removeAction,
    // 弹窗操作
    openAddModal,
    openEditModal,
    closeModal,
  };
};

export default useActionModel;
