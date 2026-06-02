/**
 * 技能管理全局状态
 */

import {
  createFlow,
  deleteFlow,
  getFlowDetail,
  getFlowList,
  updateFlow,
  updateFlowStatus,
} from '@/services/flow';
import type { FlowInfo, FlowListParams } from '@/types/flow';
import { message } from 'antd';
import { useMemo, useState } from 'react';

const useSkillModel = () => {
  /** 完整技能列表（不受 type 过滤影响，用于 skillOptions） */
  const [allFlowList, setAllFlowList] = useState<FlowInfo[]>([]);
  const [flowList, setFlowList] = useState<FlowInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);

  /** 从完整列表动态派生技能选项 */
  const skillOptions = useMemo(
    () =>
      allFlowList.map((item) => ({
        label: item.description,
        value: item.flow_id,
      })),
    [allFlowList],
  );

  /** flow_id → description 映射 */
  const skillMap = useMemo(
    () => new Map(allFlowList.map((item) => [item.flow_id, item.description])),
    [allFlowList],
  );

  /** description → flow_id 映射（用于回显转换） */
  const descToFlowIdMap = useMemo(
    () => new Map(allFlowList.map((item) => [item.description, item.flow_id])),
    [allFlowList],
  );

  /** 加载全部技能（供 skillOptions 使用，始终请求最新数据） */
  const fetchAllFlows = async () => {
    try {
      const res = await getFlowList({
        page: '1',
        page_size: '100',
        status: '1',
      });
      setAllFlowList(res.list || []);
    } catch {
      // ignore
    }
  };

  const fetchFlowList = async (params: FlowListParams) => {
    setListLoading(true);
    try {
      const res = await getFlowList(params);
      setFlowList(res.list || []);
      setTotal(res.total || 0);
      return { data: res.list || [], total: res.total || 0, success: true };
    } catch {
      return { data: [], total: 0 };
    } finally {
      setListLoading(false);
    }
  };

  const fetchFlowDetail = async (id: number) => {
    return await getFlowDetail(id);
  };

  const addFlow = async (
    data: Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>,
  ) => {
    await createFlow(data);
    await fetchAllFlows();
    message.success('新建成功');
  };

  const editFlow = async (
    id: number,
    data: Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>,
  ) => {
    await updateFlow(id, data);
    const updater = (prev: FlowInfo[]) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item));
    setFlowList(updater);
    setAllFlowList(updater);
    message.success('编辑成功');
  };

  const removeFlow = async (id: number) => {
    await deleteFlow(id);
    setFlowList((prev) => prev.filter((item) => item.id !== id));
    setAllFlowList((prev) => prev.filter((item) => item.id !== id));
    setTotal((prev) => Math.max(0, prev - 1));
    message.success('删除成功');
  };

  const toggleFlowStatus = async (id: number, status: 0 | 1) => {
    await updateFlowStatus(id, status);
    const updater = (prev: FlowInfo[]) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item));
    setFlowList(updater);
    setAllFlowList(updater);
    message.success('状态更新成功');
  };

  return {
    flowList,
    total,
    listLoading,
    skillOptions,
    skillMap,
    descToFlowIdMap,
    fetchAllFlows,
    fetchFlowList,
    fetchFlowDetail,
    addFlow,
    editFlow,
    removeFlow,
    toggleFlowStatus,
  };
};

export default useSkillModel;
