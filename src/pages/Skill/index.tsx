import type { SkillInfo } from '@/models/skill';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useModel, useNavigate, useSearchParams } from '@umijs/max';
import { Button, Popconfirm, Space, Switch, Tabs, Tag, message } from 'antd';
import React, { useRef } from 'react';
import QnAEditModal from './components/QnAEditModal';

/**
 * 技能管理页面
 *
 * - 两个 Tab：问答页面技能 / 创作页面技能
 * - 问答技能使用简单 Modal 编辑
 * - 创作技能使用 Drawer 编辑（含多步骤表单配置）
 * - 所有数据操作通过 useModel('skill') 完成
 */
const SkillPage: React.FC = () => {
  const skillModel = useModel('skill');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'qna';
  const qnaActionRef = useRef<ActionType>();
  const creationActionRef = useRef<ActionType>();

  if (!skillModel) {
    return <PageContainer loading />;
  }

  const {
    fetchSkillList = async () => ({ data: [], total: 0 }),
    removeSkill = async () => {},
    editSkill = async () => {},
    openAddModal = () => {},
    openEditModal = () => {},
  } = skillModel;

  // ── 问答表格列定义 ────────────────────────────────────────
  const qnaColumns: ProColumns<SkillInfo>[] = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 70,
      search: false,
      render: (_, __, index) => index + 1,
    },
    {
      title: '技能名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '工作流ID',
      dataIndex: 'workflowId',
      width: 120,
      search: false,
    },
    {
      title: '权限标识key',
      dataIndex: 'code',
      width: 180,
      search: false,
      render: (_, record) => <Tag>{record.code}</Tag>,
    },
    {
      title: '是否启用',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      valueEnum: {
        0: { text: '禁用', status: 'default' },
        1: { text: '启用', status: 'success' },
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={async (checked) => {
            await editSkill({ id: record.id, status: checked ? 1 : 0 });
            qnaActionRef.current?.reload();
          }}
        />
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => openEditModal(record.id)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除该技能？"
            onConfirm={async () => {
              await removeSkill(record.id);
              message.success('删除成功');
              qnaActionRef.current?.reload();
            }}
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // ── 创作表格列定义 ────────────────────────────────────────
  const creationColumns: ProColumns<SkillInfo>[] = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 70,
      search: false,
      render: (_, __, index) => index + 1,
    },
    {
      title: '技能名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '工作流ID',
      dataIndex: 'workflowId',
      width: 120,
      search: false,
    },
    {
      title: '权限标识key',
      dataIndex: 'code',
      width: 180,
      search: false,
      render: (_, record) => <Tag>{record.code}</Tag>,
    },
    {
      title: '步骤数',
      dataIndex: 'stepConfig',
      width: 100,
      search: false,
      render: (_, record) => {
        const count = record.stepConfig?.length || 0;
        return <Tag color="blue">{count} 步</Tag>;
      },
    },
    {
      title: '是否启用',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      valueEnum: {
        0: { text: '禁用', status: 'default' },
        1: { text: '启用', status: 'success' },
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={async (checked) => {
            await editSkill({ id: record.id, status: checked ? 1 : 0 });
            creationActionRef.current?.reload();
          }}
        />
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => navigate(`/skill/creation-config/${record.id}`)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除该技能？"
            onConfirm={async () => {
              await removeSkill(record.id);
              message.success('删除成功');
              creationActionRef.current?.reload();
            }}
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // ── 请求函数 ──────────────────────────────────────────────
  const fetchQnAList = async (params: any) => {
    const result = await fetchSkillList({
      current: params.current,
      pageSize: params.pageSize,
      name: params.name,
      status: params.status,
      page: 'qna',
    });
    return { data: result.data, success: true, total: result.total };
  };

  const fetchCreationList = async (params: any) => {
    const result = await fetchSkillList({
      current: params.current,
      pageSize: params.pageSize,
      name: params.name,
      status: params.status,
      page: 'creation',
    });
    return { data: result.data, success: true, total: result.total };
  };

  return (
    <PageContainer
      header={{
        title: '技能管理',
        subTitle: '管理小程序问答页面和创作页面的技能配置',
      }}
    >
      <Tabs
        defaultActiveKey={defaultTab}
        items={[
          {
            key: 'qna',
            label: '问答页面技能',
            children: (
              <>
                <ProTable<SkillInfo>
                  headerTitle="问答技能列表"
                  actionRef={qnaActionRef}
                  rowKey="id"
                  search={{ labelWidth: 'auto' }}
                  toolBarRender={() => [
                    <Button
                      key="add"
                      type="primary"
                      icon={<PlusOutlined />}
                      onClick={openAddModal}
                    >
                      新建技能
                    </Button>,
                  ]}
                  request={fetchQnAList}
                  columns={qnaColumns}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total: number) => `共 ${total} 条`,
                  }}
                />
                <QnAEditModal
                  onSuccess={() => qnaActionRef.current?.reload()}
                />
              </>
            ),
          },
          {
            key: 'creation',
            label: '创作页面技能',
            children: (
              <>
                <ProTable<SkillInfo>
                  headerTitle="创作技能列表"
                  actionRef={creationActionRef}
                  rowKey="id"
                  search={{ labelWidth: 'auto' }}
                  toolBarRender={() => [
                    <Button
                      key="add"
                      type="primary"
                      icon={<PlusOutlined />}
                      onClick={() => navigate('/skill/creation-config')}
                    >
                      新建技能
                    </Button>,
                  ]}
                  request={fetchCreationList}
                  columns={creationColumns}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total: number) => `共 ${total} 条`,
                  }}
                />
                {/* 创作技能编辑已迁移至独立页面 /skill/creation-config */}
              </>
            ),
          },
        ]}
      />
    </PageContainer>
  );
};

export default SkillPage;
