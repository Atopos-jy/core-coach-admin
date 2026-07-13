import { useColumnPermission } from '@/hooks';
import type { TagItem } from '@/types';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, useAccess, useModel } from '@umijs/max';
import { Badge, Button, Space, Switch, Tag } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import DeleteModal from './components/DeleteModal';
import EditModal from './components/EditModal';

const TagPage: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const tagModel = useModel('tag');
  const { filterColumns } = useColumnPermission({
    status: 'admin:tag:status',
    option: 'admin:tag:update',
  });

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteTagItem, setDeleteTagItem] = useState<{
    code: string;
    tag_name: string;
    linked_user: number;
    status: number;
  } | null>(null);

  if (!tagModel) {
    return <PageContainer loading />;
  }

  const {
    fetchTagList,
    removeTag,
    migrateTag,
    changeTagStatus,
    openAddModal,
    openEditModal,
  } = tagModel;

  const handleDelete = (record: TagItem) => {
    setDeleteTagItem({
      code: record.code,
      tag_name: record.tag_name,
      linked_user: record.linked_user || 0,
      status: record.status,
    });
    setDeleteModalVisible(true);
  };

  const handleConfirmDelete = async (migrateToCode?: string) => {
    if (!deleteTagItem) return;
    try {
      if (migrateToCode) {
        await migrateTag({
          code: deleteTagItem.code,
          target_code: migrateToCode,
        });
      }
      await removeTag(deleteTagItem.code);
      setDeleteModalVisible(false);
      setDeleteTagItem(null);
      actionRef.current?.reload();
    } catch {
      // 拦截器已处理错误提示
    }
  };

  const allColumns: ProColumns<TagItem>[] = [
    {
      title: '标签ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
    {
      title: '标签名称',
      dataIndex: 'tag_name',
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
      render: (_, record) => (
        <div
          className="inline-block px-3.5 py-1 text-sm font-medium text-white rounded"
          style={{ backgroundColor: record.color }}
        >
          {record.tag_name}
        </div>
      ),
    },
    {
      title: '绑定小程序功能',
      dataIndex: 'perms',
      width: 300,
      search: false,
      render: (_, record) => (
        <div className="flex flex-wrap gap-1">
          {record.perms && record.perms.length > 0 ? (
            record.perms.map((perm, index) => (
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
                {perm}
              </Tag>
            ))
          ) : (
            <span className="text-gray-400 text-sm">未绑定功能</span>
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
          disabled={!access.hasPermission('admin:tag:status')}
          onChange={async (checked) => {
            try {
              await changeTagStatus(record.code, checked ? 1 : 0);
              actionRef.current?.reload();
            } catch {
              // 错误提示已在 request 拦截器统一处理
            }
          }}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      search: false,
      render: (_, record) =>
        dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '关联用户',
      dataIndex: 'linked_user',
      width: 120,
      search: false,
      render: (_, record) => {
        const count = record.linked_user || 0;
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
                onClick={() => history.push(`/user?tag_id=${record.id}`)}
                className="p-0"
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
          {access.hasPermission('admin:tag:update') && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => openEditModal(record)}
            >
              编辑
            </Button>
          )}
          {access.hasPermission('admin:tag:delete') && (
            <Button
              type="link"
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record)}
            >
              删除
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const columns = filterColumns(allColumns);

  return (
    <PageContainer
      header={{
        title: '会员等级管理',
        subTitle: '管理会员标签，为用户分类和标记',
      }}
    >
      <ProTable<TagItem>
        headerTitle="标签列表"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:tag:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={openAddModal}
            >
              新建标签
            </Button>
          ),
        ]}
        request={async (params) => {
          const result = await fetchTagList({
            current: params.current,
            pageSize: params.pageSize,
            tag_name: params.tag_name,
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

      <EditModal
        onSuccess={() => {
          actionRef.current?.reload();
        }}
      />

      {deleteTagItem && (
        <DeleteModal
          visible={deleteModalVisible}
          tagCode={deleteTagItem.code}
          tagName={deleteTagItem.tag_name}
          userCount={deleteTagItem.linked_user}
          isDisabled={deleteTagItem.status === 0}
          onCancel={() => {
            setDeleteModalVisible(false);
            setDeleteTagItem(null);
          }}
          onConfirm={handleConfirmDelete}
        />
      )}
    </PageContainer>
  );
};

export default TagPage;
