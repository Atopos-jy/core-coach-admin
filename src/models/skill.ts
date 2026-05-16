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

/** 表单字段配置 */
export interface FormFieldConfig {
  id: string;
  label: string;
  fieldType:
    | 'input'
    | 'textarea'
    | 'select'
    | 'radio'
    | 'checkbox'
    | 'switch'
    | 'datepicker'
    | 'upload';
  required: boolean;
  placeholder?: string;
  options?: { label: string; value: string }[];
  sort: number;
}

/** 步骤配置 */
export interface StepConfig {
  id: string;
  title: string;
  fields: FormFieldConfig[];
  sort: number;
}

/** 组件功能选项 */
export const WIDGET_OPTIONS = [
  { label: '道具库', value: 'propLibrary', icon: 'GiftOutlined' },
  { label: '动作库', value: 'actionLibrary', icon: 'ThunderboltOutlined' },
  { label: '上传视频', value: 'uploadVideo', icon: 'VideoCameraOutlined' },
  { label: '参数设置', value: 'parameterSettings', icon: 'SettingOutlined' },
  { label: '生成模板', value: 'templateGenerator', icon: 'FileAddOutlined' },
];

/** 参数设置子选项 */
export const PARAM_SUB_OPTIONS = [
  { label: '游戏类型', value: 'gameType' },
  { label: '人数', value: 'playerCount' },
  { label: '年龄', value: 'age' },
];

/** 创作页面步骤配置 */
export interface CreationStepConfig {
  id: string;
  title: string;
  sort: number;
  widget: string;
  paramOptions?: string[];
}

export interface CreationSkillConfig {
  id: number;
  name: string;
  code: string;
  workflowId?: string;
  description?: string;
  status: number;
  steps: CreationStepConfig[];
  createdAt: string;
  updatedAt: string;
}

export interface SkillInfo {
  id: number;
  name: string;
  code: string;
  workflowId?: string;
  page: 'qna' | 'creation';
  description?: string;
  status: number; // 0-禁用，1-启用
  stepConfig?: StepConfig[];
  createdAt: string;
  updatedAt: string;
}

/** 所属页面选项 */
export const PAGE_OPTIONS = [
  { label: '问答页面', value: 'qna' },
  { label: '创作页面', value: 'creation' },
];

/** 字段类型选项 */
export const FIELD_TYPE_OPTIONS = [
  { label: '输入框', value: 'input' },
  { label: '文本域', value: 'textarea' },
  { label: '下拉选择', value: 'select' },
  { label: '单选框', value: 'radio' },
  { label: '复选框', value: 'checkbox' },
  { label: '开关', value: 'switch' },
  { label: '日期选择', value: 'datepicker' },
  { label: '文件上传', value: 'upload' },
];

/** 生成 mock 步骤配置 */
const createMockStepConfig = (): StepConfig[] => [
  {
    id: 'step_1',
    title: '基本信息',
    sort: 1,
    fields: [
      {
        id: 'field_1',
        label: '训练名称',
        fieldType: 'input',
        required: true,
        placeholder: '请输入训练名称',
        sort: 1,
      },
      {
        id: 'field_2',
        label: '训练时长',
        fieldType: 'input',
        required: true,
        placeholder: '请输入训练时长（分钟）',
        sort: 2,
      },
    ],
  },
  {
    id: 'step_2',
    title: '详细配置',
    sort: 2,
    fields: [
      {
        id: 'field_3',
        label: '训练类型',
        fieldType: 'select',
        required: true,
        options: [
          { label: '力量训练', value: 'strength' },
          { label: '有氧训练', value: 'cardio' },
          { label: '柔韧训练', value: 'flexibility' },
        ],
        sort: 1,
      },
      {
        id: 'field_4',
        label: '训练说明',
        fieldType: 'textarea',
        required: false,
        placeholder: '请输入训练说明',
        sort: 2,
      },
    ],
  },
];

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

/** 创作技能配置 mock 数据 */
const MOCK_CREATION_CONFIGS: CreationSkillConfig[] = [
  {
    id: 6,
    name: '教案导',
    code: 'lesson_plan_guide',
    workflowId: 'wf_006',
    description: '教案导权限',
    status: 1,
    steps: [
      {
        id: 'step_1',
        title: '选择道具',
        sort: 1,
        widget: 'propLibrary',
      },
      {
        id: 'step_2',
        title: '动作训练',
        sort: 2,
        widget: 'parameterSettings',
        paramOptions: ['gameType', 'playerCount', 'age'],
      },
      {
        id: 'step_3',
        title: '生成教案',
        sort: 3,
        widget: 'templateGenerator',
      },
    ],
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
  },
  {
    id: 7,
    name: '视频学习',
    code: 'video_learning',
    workflowId: 'wf_007',
    description: '视频学习权限',
    status: 1,
    steps: [
      {
        id: 'step_1',
        title: '选择游戏',
        sort: 1,
        widget: 'uploadVideo',
      },
      {
        id: 'step_2',
        title: '参数配置',
        sort: 2,
        widget: 'parameterSettings',
        paramOptions: ['gameType', 'playerCount'],
      },
    ],
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
  },
  {
    id: 8,
    name: '课程预约',
    code: 'course_booking',
    workflowId: 'wf_008',
    description: '课程预约权限',
    status: 1,
    steps: [
      {
        id: 'step_1',
        title: '选择模板',
        sort: 1,
        widget: 'uploadVideo',
      },
      {
        id: 'step_2',
        title: '参数设置',
        sort: 2,
        widget: 'parameterSettings',
        paramOptions: ['gameType', 'playerCount', 'age'],
      },
    ],
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
  },
  {
    id: 9,
    name: '校案导',
    code: 'school_case_guide',
    workflowId: 'wf_009',
    description: '校案导权限',
    status: 0,
    steps: [
      {
        id: 'step_1',
        title: '选择道具',
        sort: 1,
        widget: 'propLibrary',
      },
      {
        id: 'step_2',
        title: '配置参数',
        sort: 2,
        widget: 'parameterSettings',
        paramOptions: ['gameType', 'age'],
      },
      {
        id: 'step_3',
        title: '生成模板',
        sort: 3,
        widget: 'templateGenerator',
      },
    ],
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
  },
];

const useSkillModel = () => {
  // ── 列表状态 ──────────────────────────────────────────────
  const [skillList, setSkillList] = useState<SkillInfo[]>([
    // 问答页面技能
    {
      id: 1,
      name: '查看动作库',
      code: 'view_action_library',
      workflowId: 'wf_001',
      page: 'qna',
      description: '查看动作库权限',
      status: 1,
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 2,
      name: '查看教案',
      code: 'view_lesson_plan',
      workflowId: 'wf_002',
      page: 'qna',
      description: '查看教案权限',
      status: 1,
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 3,
      name: '会员中心',
      code: 'member_center',
      workflowId: 'wf_003',
      page: 'qna',
      description: '会员中心权限',
      status: 1,
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 4,
      name: '个人中心',
      code: 'personal_center',
      workflowId: 'wf_004',
      page: 'qna',
      description: '个人中心权限',
      status: 1,
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 5,
      name: '查看游戏',
      code: 'view_game',
      workflowId: 'wf_005',
      page: 'qna',
      description: '查看游戏权限',
      status: 0,
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    // 创作页面技能
    {
      id: 6,
      name: '教案导',
      code: 'lesson_plan_guide',
      workflowId: 'wf_006',
      page: 'creation',
      description: '教案导权限',
      status: 1,
      stepConfig: createMockStepConfig(),
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 7,
      name: '视频学习',
      code: 'video_learning',
      workflowId: 'wf_007',
      page: 'creation',
      description: '视频学习权限',
      status: 1,
      stepConfig: createMockStepConfig(),
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 8,
      name: '课程预约',
      code: 'course_booking',
      workflowId: 'wf_008',
      page: 'creation',
      description: '课程预约权限',
      status: 1,
      stepConfig: createMockStepConfig(),
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
    {
      id: 9,
      name: '校案导',
      code: 'school_case_guide',
      workflowId: 'wf_009',
      page: 'creation',
      description: '校案导权限',
      status: 0,
      stepConfig: createMockStepConfig(),
      createdAt: '2024-01-01 00:00:00',
      updatedAt: '2024-01-01 00:00:00',
    },
  ]);
  const [total, setTotal] = useState(skillList.length);
  const [listLoading, setListLoading] = useState(false);

  // ── 弹窗状态 ──────────────────────────────────────────────
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<number | null>(null);

  // ── 创作抽屉状态 ──────────────────────────────────────────
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedCreationSkillId, setSelectedCreationSkillId] = useState<
    number | null
  >(null);

  // ── 列表操作 ──────────────────────────────────────────────

  /** 获取技能列表 */
  const fetchSkillList = async (params?: {
    current?: number;
    pageSize?: number;
    name?: string;
    status?: number;
    page?: 'qna' | 'creation';
  }) => {
    setListLoading(true);
    try {
      // 模拟 API 调用
      let filtered = [...skillList];

      if (params?.page) {
        filtered = filtered.filter((skill) => skill.page === params.page);
      }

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

  // ── 创作抽屉操作 ──────────────────────────────────────────

  /** 打开新建创作技能抽屉 */
  const openAddCreationDrawer = () => {
    setSelectedCreationSkillId(null);
    setDrawerVisible(true);
  };

  /** 打开编辑创作技能抽屉 */
  const openEditCreationDrawer = (skillId: number) => {
    setSelectedCreationSkillId(skillId);
    setDrawerVisible(true);
  };

  /** 关闭抽屉 */
  const closeDrawer = () => {
    setDrawerVisible(false);
    setSelectedCreationSkillId(null);
  };

  // ── 创作配置页面状态 ─────────────────────────────────────
  const [creationConfigs, setCreationConfigs] = useState<CreationSkillConfig[]>(
    MOCK_CREATION_CONFIGS,
  );

  /** 获取创作技能配置详情 */
  const fetchCreationConfig = async (
    id: number,
  ): Promise<CreationSkillConfig | null> => {
    return creationConfigs.find((c) => c.id === id) || null;
  };

  /** 保存创作技能配置 */
  const saveCreationConfig = async (
    config: Omit<CreationSkillConfig, 'id' | 'createdAt' | 'updatedAt'>,
  ) => {
    const newConfig: CreationSkillConfig = {
      ...config,
      id: Math.max(...creationConfigs.map((c) => c.id), 0) + 1,
      createdAt: new Date().toLocaleString('zh-CN'),
      updatedAt: new Date().toLocaleString('zh-CN'),
    };
    setCreationConfigs([...creationConfigs, newConfig]);
    return newConfig;
  };

  /** 更新创作技能配置 */
  const updateCreationConfig = async (
    id: number,
    data: Partial<CreationSkillConfig>,
  ) => {
    setCreationConfigs(
      creationConfigs.map((c) =>
        c.id === id
          ? { ...c, ...data, updatedAt: new Date().toLocaleString('zh-CN') }
          : c,
      ),
    );
  };

  return {
    // 列表数据
    skillList,
    total,
    listLoading,
    // 问答弹窗状态
    editModalVisible,
    selectedSkillId,
    // 创作抽屉状态
    drawerVisible,
    selectedCreationSkillId,
    // 列表操作
    fetchSkillList,
    fetchSkillDetail,
    addSkill,
    editSkill,
    removeSkill,
    // 问答弹窗操作
    openAddModal,
    openEditModal,
    closeModal,
    // 创作抽屉操作
    openAddCreationDrawer,
    openEditCreationDrawer,
    closeDrawer,
    // 创作配置页面
    creationConfigs,
    fetchCreationConfig,
    saveCreationConfig,
    updateCreationConfig,
    // 静态配置
    skillOptions: SKILL_OPTIONS,
    pageOptions: PAGE_OPTIONS,
    fieldTypeOptions: FIELD_TYPE_OPTIONS,
  };
};

export default useSkillModel;
