import type { TagInfo } from '@/types';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, useModel } from '@umijs/max';
import { Badge, Button, Space, Switch, Tag, message } from 'antd';
import React, { useRef, useState } from 'react';
import DeleteModal from './components/DeleteModal';
import EditModal from './components/EditModal';

/**
 * 会员标签管理页面
 *
 * - 所有数据操作通过 useModel('tag') 完成
 * - 弹窗开关由 model 控制，无需本地 state
 * - EditModal 也通过 useModel('tag') 通信，自动同步
 */
const TagPage: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const tagModel = useModel('tag');

  // 删除弹窗状态
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteTagInfo, setDeleteTagInfo] = useState<{
    id: number;
    name: string;
    userCount: number;
    status: number;
  } | null>(null);

  // model 未初始化时显示加载状态
  if (!tagModel) {
    return <PageContainer loading />;
  }

  const {
    fetchTagList = async () => ({ data: [], total: 0 }),
    removeTag = async () => {},
    editTag = async () => {},
    openAddModal = () => {},
    openEditModal = () => {},
  } = tagModel;

  // 打开删除弹窗
  const handleDelete = (record: TagInfo) => {
    setDeleteTagInfo({
      id: record.id,
      name: record.name,
      userCount: record.userCount || 0,
      status: record.status,
    });
    setDeleteModalVisible(true);
  };

  // 确认删除
  const handleConfirmDelete = async (migrateToTagId?: number) => {
    if (!deleteTagInfo) return;

    try {
      // 如果有迁移目标标签，先迁移用户
      if (migrateToTagId) {
        // TODO: 调用用户迁移接口
        // await migrateUsers(deleteTagInfo.id, migrateToTagId);
        console.log(`迁移用户从标签 ${deleteTagInfo.id} 到 ${migrateToTagId}`);
      }

      // 删除标签
      await removeTag(deleteTagInfo.id);
      message.success('删除成功');
      setDeleteModalVisible(false);
      setDeleteTagInfo(null);
      actionRef.current?.reload();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const columns: ProColumns<TagInfo>[] = [
    {
      title: '标签ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
    {
      title: '标签名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '标签标识',
      dataIndex: 'code',
      width: 150,
      search: false,
    },
    {
      title: '标签预览',
      dataIndex: 'color',
      width: 150,
      search: false,
      render: (_, record: TagInfo) => (
        <span
          style={{
            display: 'inline-block',
            padding: '4px 14px',
            backgroundColor: record.color,
            color: '#fff',
            fontSize: '13px',
            fontWeight: 500,
            borderRadius: '6px',
          }}
        >
          {record.name}
        </span>
      ),
    },
    {
      title: '绑定小程序功能',
      dataIndex: 'features',
      width: 300,
      search: false,
      render: (_, record: TagInfo) => (
        <div className="flex flex-wrap gap-2">
          {record.features && record.features.length > 0 ? (
            record.features.map((feature, index) => (
              <Tag
                key={index}
                color={record.color}
                style={{
                  padding: '4px 12px',
                  fontSize: '12px',
                  fontWeight: 500,
                  border: `1px solid ${record.color}`,
                  backgroundColor: `${record.color}15`,
                  color: record.color,
                }}
              >
                {feature}
              </Tag>
            ))
          ) : (
            <span className="text-gray-400">未绑定功能</span>
          )}
        </div>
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
            await editTag({ id: record.id, status: checked ? 1 : 0 });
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
    },
    {
      title: '关联用户',
      dataIndex: 'userCount',
      width: 120,
      search: false,
      render: (_, record: TagInfo) => {
        const count = record.userCount || 0;
        return (
          <div className="flex items-center gap-2">
            <Badge
              count={count}
              showZero
              style={{
                backgroundColor: count > 0 ? record.color : '#d9d9d9',
              }}
            />
            {count > 0 && (
              <Button
                type="link"
                size="small"
                icon={<UserOutlined />}
                onClick={() => {
                  // 跳转到用户列表页，并筛选该标签的用户
                  history.push(`/user?tagId=${record.id}`);
                }}
                style={{ padding: 0 }}
              >
                查看
              </Button>
            )}
          </div>
        );
      },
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
          <Button
            type="link"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer
      header={{
        title: '会员等级管理',
        subTitle: '管理会员标签，为用户分类和标记',
      }}
    >
      <ProTable<TagInfo>
        headerTitle="标签列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={openAddModal}
          >
            新建标签
          </Button>,
        ]}
        request={async (params) => {
          const result = await fetchTagList({
            current: params.current,
            pageSize: params.pageSize,
            name: params.name,
            status: params.status,
          });
          return {
            data: result.data,
            success: true,
            total: result.total,
          };
        }}
        columns={columns}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total: number) => `共 ${total} 条`,
        }}
      />

      {/* EditModal 通过 useModel('tag') 与列表通信，无需传 props */}
      <EditModal />

      {/* 删除确认弹窗 */}
      {deleteTagInfo && (
        <DeleteModal
          visible={deleteModalVisible}
          tagId={deleteTagInfo.id}
          tagName={deleteTagInfo.name}
          userCount={deleteTagInfo.userCount}
          isDisabled={deleteTagInfo.status === 0}
          onCancel={() => {
            setDeleteModalVisible(false);
            setDeleteTagInfo(null);
          }}
          onConfirm={handleConfirmDelete}
        />
      )}
    </PageContainer>
  );
};

export default TagPage;
