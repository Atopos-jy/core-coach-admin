/**
 * 道具管理全局状态
 *
 * 职责：
 * - 道具列表的增删改查
 * - 弹窗开关与当前编辑的 propId
 *
 * 不在此处管理：
 * - 弹窗内部表单字段（由 Form 自己管理）
 */

import { useState } from 'react';

/** 道具信息 */
export interface PropInfo {
  id: number;
  name: string;
  image: string;
  status: number; // 0-禁用，1-启用
  createdAt: string;
  updatedAt: string;
}

/** Mock 道具数据 */
const MOCK_PROPS: PropInfo[] = [
  {
    id: 1,
    name: '篮球',
    image: 'https://via.placeholder.com/80x80/1677ff/fff?text=篮球',
    status: 1,
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
  },
  {
    id: 2,
    name: '足球',
    image: 'https://via.placeholder.com/80x80/fa8c16/fff?text=足球',
    status: 1,
    createdAt: '2024-01-02 00:00:00',
    updatedAt: '2024-01-02 00:00:00',
  },
  {
    id: 3,
    name: '跳绳',
    image: 'https://via.placeholder.com/80x80/52c41a/fff?text=跳绳',
    status: 1,
    createdAt: '2024-01-03 00:00:00',
    updatedAt: '2024-01-03 00:00:00',
  },
  {
    id: 4,
    name: '哑铃',
    image: 'https://via.placeholder.com/80x80/722ed1/fff?text=哑铃',
    status: 0,
    createdAt: '2024-01-04 00:00:00',
    updatedAt: '2024-01-04 00:00:00',
  },
  {
    id: 5,
    name: '标志桶',
    image: 'https://via.placeholder.com/80x80/13c2c2/fff?text=标志桶',
    status: 1,
    createdAt: '2024-01-05 00:00:00',
    updatedAt: '2024-01-05 00:00:00',
  },
  {
    id: 6,
    name: '体操垫',
    image: 'https://via.placeholder.com/80x80/ff4d4f/fff?text=体操垫',
    status: 1,
    createdAt: '2024-01-06 00:00:00',
    updatedAt: '2024-01-06 00:00:00',
  },
];

const usePropsModel = () => {
  // ── 列表状态 ──────────────────────────────────────────────
  const [propList, setPropList] = useState<PropInfo[]>(MOCK_PROPS);
  const [total, setTotal] = useState(MOCK_PROPS.length);
  const [listLoading, setListLoading] = useState(false);

  // ── 弹窗状态 ──────────────────────────────────────────────
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedPropId, setSelectedPropId] = useState<number | null>(null);

  // ── 列表操作 ──────────────────────────────────────────────

  /** 获取道具列表 */
  const fetchPropList = async (params?: {
    current?: number;
    pageSize?: number;
    name?: string;
    status?: number;
  }) => {
    setListLoading(true);
    try {
      let filtered = [...propList];

      if (params?.name) {
        filtered = filtered.filter((p) => p.name.includes(params.name!));
      }
      if (params?.status !== undefined) {
        filtered = filtered.filter((p) => p.status === params.status);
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

  /** 获取道具详情 */
  const fetchPropDetail = async (id: number) => {
    return propList.find((p) => p.id === id) || null;
  };

  /** 新增道具 */
  const addProp = async (
    data: Omit<PropInfo, 'id' | 'createdAt' | 'updatedAt'>,
  ) => {
    const newProp: PropInfo = {
      ...data,
      id: Math.max(...propList.map((p) => p.id), 0) + 1,
      createdAt: new Date().toLocaleString('zh-CN'),
      updatedAt: new Date().toLocaleString('zh-CN'),
    };
    setPropList([...propList, newProp]);
    setTotal(total + 1);
  };

  /** 更新道具 */
  const editProp = async (data: Partial<PropInfo> & { id: number }) => {
    setPropList(
      propList.map((p) =>
        p.id === data.id
          ? { ...p, ...data, updatedAt: new Date().toLocaleString('zh-CN') }
          : p,
      ),
    );
  };

  /** 删除道具 */
  const removeProp = async (id: number) => {
    setPropList(propList.filter((p) => p.id !== id));
    setTotal(total - 1);
  };

  // ── 弹窗操作 ──────────────────────────────────────────────

  /** 打开新建弹窗 */
  const openAddModal = () => {
    setSelectedPropId(null);
    setEditModalVisible(true);
  };

  /** 打开编辑弹窗 */
  const openEditModal = (propId: number) => {
    setSelectedPropId(propId);
    setEditModalVisible(true);
  };

  /** 关闭弹窗 */
  const closeModal = () => {
    setEditModalVisible(false);
    setSelectedPropId(null);
  };

  return {
    // 列表数据
    propList,
    total,
    listLoading,
    // 弹窗状态
    editModalVisible,
    selectedPropId,
    // 列表操作
    fetchPropList,
    fetchPropDetail,
    addProp,
    editProp,
    removeProp,
    // 弹窗操作
    openAddModal,
    openEditModal,
    closeModal,
  };
};

export default usePropsModel;
