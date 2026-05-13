/**
 * 技能管理全局状态
 *
 * 职责：
 * - 管理所有可用的技能（权限）
 * - 提供技能的增删改查操作
 * - 管理技能编辑弹窗的开关状态
 * - 技能选项作为全局共享配置（供 Tag 编辑弹窗使用）
 *
 * 不在此处管理：
 * - 弹窗内部表单字段（由 Form 自己管理）
 */

import { useState } from 'react';

export interface SkillInfo {
  id: number;
  name: string;
  code: string;
  description?: string;
  status: number; // 0-禁用，1-启用
  createdAt: string;
  updatedAt: string;
}

/** 技能选项（全局共享，Tag 编辑弹窗和技能列表都可用） */
export const SKILL_OPTIONS = [
  { label: '查看动作库', value: '查看动作库' },
  { label: '查看教案', value: '查看教案' },
  { label: '教案导', value: '教案导' },
  { label: '会员中心', value: '会员中心' },
  { label: '个人中心', value: '个人中心' },
  { label: '查看游戏', value: '查看游戏' },
  { label: '视频学习', value: '视频学习' },
  { label: '课程预约', value: '课程预约' },
  { label: '校案导', value: '校案导' },
];

const useSkillModel = () => {
  // ── 列表状态 ──────────────────────────────────────────────
  const [skillList, setSkillList] = useState<SkillInfo[]>(
    SKILL_OPTIONS.map((option, index) => ({
      id: index + 1,
      name: option.label,
      code: option.value.toLowerCase().replace(/\s+/g, '_'),
      description: `${option.label}权限`,
      status: 1,
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    })),
  );
  const [total, setTotal] = useState(skillList.length);
  const [listLoading, setListLoading] = useState(false);

  // ── 弹窗状态 ──────────────────────────────────────────────
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<number | null>(null);

  // ── 列表操作 ──────────────────────────────────────────────

  /** 获取技能列表 */
  const fetchSkillList = async (params?: {
    current?: number;
    pageSize?: number;
    name?: string;
    status?: number;
  }) => {
    setListLoading(true);
    try {
      // 模拟 API 调用
      let filtered = [...skillList];

      if (params?.name) {
        filtered = filtered.filter((skill) =>
          skill.name.includes(params.name!),
        );
      }

      if (params?.status !== undefined) {
        filtered = filtered.filter((skill) => skill.status === params.status);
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

  /** 获取技能详情 */
  const fetchSkillDetail = async (id: number) => {
    return skillList.find((skill) => skill.id === id) || null;
  };

  /** 新增技能 */
  const addSkill = async (
    data: Omit<SkillInfo, 'id' | 'createdAt' | 'updatedAt'>,
  ) => {
    const newSkill: SkillInfo = {
      ...data,
      id: Math.max(...skillList.map((s) => s.id), 0) + 1,
      createdAt: new Date().toLocaleString('zh-CN'),
      updatedAt: new Date().toLocaleString('zh-CN'),
    };
    setSkillList([...skillList, newSkill]);
    setTotal(total + 1);
  };

  /** 更新技能 */
  const editSkill = async (data: Partial<SkillInfo> & { id: number }) => {
    setSkillList(
      skillList.map((skill) =>
        skill.id === data.id
          ? {
              ...skill,
              ...data,
              updatedAt: new Date().toLocaleString('zh-CN'),
            }
          : skill,
      ),
    );
  };

  /** 删除技能 */
  const removeSkill = async (id: number) => {
    setSkillList(skillList.filter((skill) => skill.id !== id));
    setTotal(total - 1);
  };

  // ── 弹窗操作 ──────────────────────────────────────────────

  /** 打开新建弹窗 */
  const openAddModal = () => {
    setSelectedSkillId(null);
    setEditModalVisible(true);
  };

  /** 打开编辑弹窗 */
  const openEditModal = (skillId: number) => {
    setSelectedSkillId(skillId);
    setEditModalVisible(true);
  };

  /** 关闭弹窗 */
  const closeModal = () => {
    setEditModalVisible(false);
    setSelectedSkillId(null);
  };

  return {
    // 列表数据
    skillList,
    total,
    listLoading,
    // 弹窗状态
    editModalVisible,
    selectedSkillId,
    // 列表操作
    fetchSkillList,
    fetchSkillDetail,
    addSkill,
    editSkill,
    removeSkill,
    // 弹窗操作
    openAddModal,
    openEditModal,
    closeModal,
    // 静态配置
    skillOptions: SKILL_OPTIONS,
  };
};

export default useSkillModel;
