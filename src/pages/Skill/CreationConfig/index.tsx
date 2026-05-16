import type { CreationStepConfig } from '@/models/skill';
import { PARAM_SUB_OPTIONS, WIDGET_OPTIONS } from '@/models/skill';
import {
  DeleteOutlined,
  GiftOutlined,
  PlusOutlined,
  SettingOutlined,
  ThunderboltOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useModel, useNavigate, useParams } from '@umijs/max';
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Col,
  Divider,
  Empty,
  Input,
  Row,
  Space,
  Switch,
  Tag,
  message,
} from 'antd';
import React, { useCallback, useEffect, useState } from 'react';

/** 组件图标映射 */
const WIDGET_ICON_MAP: Record<string, React.ReactNode> = {
  propLibrary: <GiftOutlined />,
  actionLibrary: <ThunderboltOutlined />,
  uploadVideo: <VideoCameraOutlined />,
  parameterSettings: <SettingOutlined />,
  templateGenerator: <PlusOutlined />,
};

/** 组件标签颜色映射（antd Tag 颜色） */
const WIDGET_COLOR_MAP: Record<string, string> = {
  propLibrary: 'blue',
  actionLibrary: 'orange',
  uploadVideo: 'green',
  parameterSettings: 'purple',
  templateGenerator: 'cyan',
};

/** 组件主题色映射（用于选中态边框、阴影、图标） */
const WIDGET_THEME_MAP: Record<
  string,
  { color: string; bg: string; shadow: string }
> = {
  propLibrary: {
    color: '#1677ff',
    bg: '#e6f4ff',
    shadow: '0 0 0 2px rgba(22,119,255,0.15)',
  },
  actionLibrary: {
    color: '#fa8c16',
    bg: '#fff7e6',
    shadow: '0 0 0 2px rgba(250,140,22,0.15)',
  },
  uploadVideo: {
    color: '#52c41a',
    bg: '#f6ffed',
    shadow: '0 0 0 2px rgba(82,196,26,0.15)',
  },
  parameterSettings: {
    color: '#722ed1',
    bg: '#f9f0ff',
    shadow: '0 0 0 2px rgba(114,46,209,0.15)',
  },
  templateGenerator: {
    color: '#13c2c2',
    bg: '#e6fffb',
    shadow: '0 0 0 2px rgba(19,194,194,0.15)',
  },
};

/** 生成唯一 ID */
const genId = () =>
  `step_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

const MIN_STEPS = 2;
const MAX_STEPS = 7;

const CreationConfigPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const skillModel = useModel('skill');

  const {
    fetchCreationConfig = async () => null,
    saveCreationConfig = async () => ({} as any),
    updateCreationConfig = async () => {},
  } = skillModel ?? {};

  // ── 基本信息状态 ──────────────────────────────────────────
  const [name, setName] = useState('');
  const [workflowId, setWorkflowId] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(1);
  const [loading, setLoading] = useState(false);

  // ── 步骤配置状态 ──────────────────────────────────────────
  const [steps, setSteps] = useState<CreationStepConfig[]>([]);
  const [activeStepId, setActiveStepId] = useState<string | null>(null);

  const isEdit = !!id;

  // ── 加载数据 ──────────────────────────────────────────────
  useEffect(() => {
    if (isEdit && fetchCreationConfig) {
      setLoading(true);
      fetchCreationConfig(Number(id))
        .then((res) => {
          if (res) {
            setName(res.name);
            setWorkflowId(res.workflowId || '');
            setCode(res.code);
            setStatus(res.status);
            setSteps(res.steps || []);
            if (res.steps?.length) {
              setActiveStepId(res.steps[0].id);
            }
          }
        })
        .finally(() => setLoading(false));
    } else {
      // 新建模式，初始化两个空步骤
      const initSteps: CreationStepConfig[] = [
        { id: genId(), title: '', sort: 1, widget: '' },
        { id: genId(), title: '', sort: 2, widget: '' },
      ];
      setSteps(initSteps);
      setActiveStepId(initSteps[0].id);
    }
  }, [id, isEdit]);

  // ── 步骤操作 ──────────────────────────────────────────────
  const activeStep = steps.find((s) => s.id === activeStepId) || null;

  const handleAddStep = useCallback(() => {
    if (steps.length >= MAX_STEPS) {
      message.warning(`最多添加 ${MAX_STEPS} 个步骤`);
      return;
    }
    const newStep: CreationStepConfig = {
      id: genId(),
      title: '',
      sort: steps.length + 1,
      widget: '',
    };
    setSteps([...steps, newStep]);
    setActiveStepId(newStep.id);
  }, [steps]);

  const handleDeleteStep = useCallback(
    (stepId: string) => {
      if (steps.length <= MIN_STEPS) {
        message.warning(`至少保留 ${MIN_STEPS} 个步骤`);
        return;
      }
      const filtered = steps.filter((s) => s.id !== stepId);
      // 重新排序
      const reordered = filtered.map((s, i) => ({ ...s, sort: i + 1 }));
      setSteps(reordered);
      if (activeStepId === stepId) {
        setActiveStepId(reordered[0]?.id || null);
      }
    },
    [steps, activeStepId],
  );

  const handleStepTitleChange = useCallback(
    (stepId: string, title: string) => {
      setSteps(steps.map((s) => (s.id === stepId ? { ...s, title } : s)));
    },
    [steps],
  );

  const handleWidgetChange = useCallback(
    (stepId: string, widget: string) => {
      setSteps(
        steps.map((s) => {
          if (s.id !== stepId) return s;
          // 如果不是参数设置，同时清除子选项
          const paramOptions =
            widget === 'parameterSettings' ? s.paramOptions : undefined;
          return { ...s, widget, paramOptions };
        }),
      );
    },
    [steps],
  );

  const handleParamOptionsChange = useCallback(
    (stepId: string, paramOptions: string[]) => {
      setSteps(
        steps.map((s) => (s.id === stepId ? { ...s, paramOptions } : s)),
      );
    },
    [steps],
  );

  // ── 保存 ──────────────────────────────────────────────────
  const handleSave = async () => {
    if (!name.trim()) {
      message.error('请输入技能名称');
      return;
    }
    if (!workflowId.trim()) {
      message.error('请输入工作流ID');
      return;
    }
    if (!code.trim()) {
      message.error('请输入权限标识key');
      return;
    }
    if (steps.length < MIN_STEPS) {
      message.error(`至少需要 ${MIN_STEPS} 个步骤`);
      return;
    }

    // 校验每个步骤
    for (let i = 0; i < steps.length; i++) {
      if (!steps[i].title.trim()) {
        message.error(`请填写步骤 ${i + 1} 的标题`);
        setActiveStepId(steps[i].id);
        return;
      }
      if (!steps[i].widget) {
        message.error(`请选择步骤 ${i + 1} 的组件功能`);
        setActiveStepId(steps[i].id);
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        name,
        workflowId,
        code,
        status,
        steps,
      };
      if (isEdit) {
        await updateCreationConfig(Number(id), payload);
      } else {
        await saveCreationConfig(payload);
      }
      message.success('保存成功');
      navigate('/skill?tab=creation');
    } catch {
      message.error('保存失败');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/skill?tab=creation');
  };

  return (
    <PageContainer
      title={isEdit ? '编辑创作技能配置' : '新建创作技能配置'}
      onBack={handleBack}
      breadcrumb={{}}
    >
      {/* ── 基本信息 ──────────────────────────────────────── */}
      <Card title="基本信息" style={{ marginBottom: 16 }}>
        <Row gutter={24}>
          <Col span={6}>
            <div className="mb-2 text-gray-600 text-sm">技能名称</div>
            <Input
              placeholder="请输入技能名称"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Col>
          <Col span={6}>
            <div className="mb-2 text-gray-600 text-sm">工作流ID</div>
            <Input
              placeholder="请输入工作流ID"
              value={workflowId}
              onChange={(e) => setWorkflowId(e.target.value)}
            />
          </Col>
          <Col span={6}>
            <div className="mb-2 text-gray-600 text-sm">权限标识key</div>
            <Input
              placeholder="如：lesson_plan_guide"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </Col>
          <Col span={6}>
            <div className="mb-2 text-gray-600 text-sm">状态</div>
            <Switch
              checked={status === 1}
              checkedChildren="启用"
              unCheckedChildren="禁用"
              onChange={(checked) => setStatus(checked ? 1 : 0)}
            />
          </Col>
        </Row>
      </Card>

      {/* ── 步骤配置 ──────────────────────────────────────── */}
      <Card title="步骤配置" style={{ marginBottom: 16 }}>
        <Row gutter={16}>
          {/* ── 左侧：步骤列表 ────────────────────────────── */}
          <Col span={7}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">步骤列表</span>
              <Button
                type="dashed"
                size="small"
                icon={<PlusOutlined />}
                onClick={handleAddStep}
                disabled={steps.length >= MAX_STEPS}
              >
                添加步骤
              </Button>
            </div>

            <div className="text-xs text-gray-400 mb-3">
              {steps.length}/{MAX_STEPS} 个步骤（至少 {MIN_STEPS} 个）
            </div>

            <div className="space-y-2">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    activeStepId === step.id
                      ? 'border-amber-500 bg-amber-50 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-amber-300'
                  }`}
                  onClick={() => setActiveStepId(step.id)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Badge
                        count={index + 1}
                        style={{
                          backgroundColor:
                            activeStepId === step.id ? '#ff7a00' : '#999',
                          fontSize: 12,
                          width: 20,
                          height: 20,
                          lineHeight: '20px',
                          borderRadius: '50%',
                        }}
                      />
                      <span className="font-medium text-sm">
                        {step.title || `步骤 ${index + 1}`}
                      </span>
                    </div>
                    <DeleteOutlined
                      className="text-gray-400 hover:text-red-500 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteStep(step.id);
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {step.widget ? (
                      <Tag
                        color={WIDGET_COLOR_MAP[step.widget]}
                        className="text-xs"
                      >
                        {WIDGET_OPTIONS.find((o) => o.value === step.widget)
                          ?.label || step.widget}
                      </Tag>
                    ) : (
                      <span className="text-xs text-gray-400">未选择组件</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Col>

          {/* ── 右侧：步骤详情配置 ────────────────────────── */}
          <Col span={17}>
            {activeStep ? (
              <div className="pl-4 border-l" style={{ minHeight: 400 }}>
                <div className="text-base font-medium mb-4">步骤详情配置</div>

                {/* 步骤标题 */}
                <div className="mb-6">
                  <div className="mb-2 text-gray-600 text-sm">步骤标题</div>
                  <Input
                    placeholder="请输入步骤标题"
                    value={activeStep.title}
                    onChange={(e) =>
                      handleStepTitleChange(activeStep.id, e.target.value)
                    }
                  />
                </div>

                <Divider />

                {/* 组件功能选择 */}
                <div className="mb-4">
                  <div className="text-gray-600 text-sm mb-3">组件功能选择</div>
                  <Row gutter={[12, 12]}>
                    {WIDGET_OPTIONS.map((opt) => {
                      const isActive = activeStep.widget === opt.value;
                      const theme = WIDGET_THEME_MAP[opt.value];
                      return (
                        <Col span={8} key={opt.value}>
                          <Card
                            hoverable
                            size="small"
                            className="text-center transition-all cursor-pointer"
                            style={
                              isActive
                                ? {
                                    borderColor: theme.color,
                                    backgroundColor: theme.bg,
                                    boxShadow: theme.shadow,
                                  }
                                : undefined
                            }
                            onClick={() =>
                              handleWidgetChange(activeStep.id, opt.value)
                            }
                          >
                            <div
                              className="text-2xl mb-2 mt-5"
                              style={{ color: isActive ? theme.color : '#999' }}
                            >
                              {WIDGET_ICON_MAP[opt.value]}
                            </div>
                            <div className="text-sm font-medium mb-5">
                              {opt.label}
                            </div>
                          </Card>
                        </Col>
                      );
                    })}
                  </Row>
                </div>

                {/* 参数设置子选项 */}
                {activeStep.widget === 'parameterSettings' && (
                  <>
                    <Divider />
                    <div className="mb-4">
                      <div className="text-gray-600 text-sm mb-3">
                        参数设置 - 子选项
                      </div>
                      <Checkbox.Group
                        value={activeStep.paramOptions || []}
                        onChange={(vals) =>
                          handleParamOptionsChange(
                            activeStep.id,
                            vals as string[],
                          )
                        }
                      >
                        <Space wrap>
                          {PARAM_SUB_OPTIONS.map((opt) => (
                            <Checkbox key={opt.value} value={opt.value}>
                              {opt.label}
                            </Checkbox>
                          ))}
                        </Space>
                      </Checkbox.Group>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Empty description="请在左侧选择一个步骤" className="mt-20" />
            )}
          </Col>
        </Row>
      </Card>

      {/* ── 底部操作栏 ──────────────────────────────────── */}
      <Card size="small">
        <div className="text-right">
          <Space>
            <Button onClick={handleBack}>取消</Button>
            <Button type="primary" loading={loading} onClick={handleSave}>
              保存
            </Button>
          </Space>
        </div>
      </Card>
    </PageContainer>
  );
};

export default CreationConfigPage;
