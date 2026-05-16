import type { PropInfo } from '@/models/props';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Button, Image, Popconfirm, Space, Switch, message } from 'antd';
import React, { useRef } from 'react';
import PropsEditModal from '../components/PropsEditModal';

/**
 * 道具管理页面
 *
 * - 上方筛选区域（ProTable 自带搜索）
 * - 下方道具列表表格
 * - 支持新增、编辑、删除操作
 */
const PropsPage: React.FC = () => {
  const propsModel = useModel('props');
  const actionRef = useRef<ActionType>();

  if (!propsModel) {
    return <PageContainer loading />;
  }

  const {
    fetchPropList = async () => ({ data: [], total: 0 }),
    removeProp = async () => {},
    editProp = async () => {},
    openAddModal = () => {},
    openEditModal = () => {},
  } = propsModel;

  // ── 表格列定义 ──────────────────────────────────────────
  const columns: ProColumns<PropInfo>[] = [
    {
      title: '道具ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '道具名称',
      dataIndex: 'name',
      width: 150,
      fieldProps: {
        placeholder: '请输入道具名称',
      },
    },
    {
      title: '道具图片',
      dataIndex: 'image',
      width: 120,
      search: false,
      render: (_, record) =>
        record.image ? (
          <Image
            src={record.image}
            alt={record.name}
            width={60}
            height={60}
            style={{ objectFit: 'cover', borderRadius: 4 }}
            fallback="https://via.placeholder.com/60x60/f0f0f0/999?text=暂无"
          />
        ) : (
          <span className="text-gray-400">暂无图片</span>
        ),
    },
    {
      title: '状态',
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
            await editProp({ id: record.id, status: checked ? 1 : 0 });
            actionRef.current?.reload();
          }}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      search: false,
      valueType: 'dateTime',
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
            title="确认删除该道具？"
            onConfirm={async () => {
              await removeProp(record.id);
              message.success('删除成功');
              actionRef.current?.reload();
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
  const fetchList = async (params: any) => {
    const result = await fetchPropList({
      current: params.current,
      pageSize: params.pageSize,
      name: params.name,
      status: params.status,
    });
    return { data: result.data, success: true, total: result.total };
  };

  return (
    <PageContainer
      header={{
        title: '道具管理',
        subTitle: '管理所有道具信息',
      }}
    >
      <ProTable<PropInfo>
        headerTitle="道具列表"
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 'auto',
          collapsed: false,
          collapseRender: false,
        }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={openAddModal}
          >
            新增道具
          </Button>,
        ]}
        request={fetchList}
        columns={columns}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total: number) => `共 ${total} 条`,
        }}
        scroll={{ x: 800 }}
      />
      <PropsEditModal onSuccess={() => actionRef.current?.reload()} />
    </PageContainer>
  );
};

export default PropsPage;
