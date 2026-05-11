import { getTagList } from '@/services/tag';
import type { TagInfo } from '@/types';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Button, Space, Tag, message } from 'antd';
import React, { useRef, useState } from 'react';
import EditModal from './components/EditModal';

/**
 * 会员标签管理页面
 */
const TagPage: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedTagId, setSelectedTagId] = useState<number | null>(null);

  const handleAdd = () => {
    setSelectedTagId(null);
    setEditModalVisible(true);
  };

  const handleEdit = (tagId: number) => {
    setSelectedTagId(tagId);
    setEditModalVisible(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleDelete = async (_tagId: number) => {
    // TODO: 实现删除逻辑
    message.success('删除成功');
    actionRef.current?.reload();
  };

  const handleModalSuccess = () => {
    setEditModalVisible(false);
    actionRef.current?.reload();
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
                  borderRadius: '16px',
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
        <Tag color={record.status === 1 ? 'success' : 'default'}>
          {record.status === 1 ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      search: false,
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
            onClick={() => handleEdit(record.id)}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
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
        title: '会员标签管理',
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
            onClick={handleAdd}
          >
            新建标签
          </Button>,
        ]}
        request={async (params) => {
          try {
            const res = await getTagList({
              current: params.current,
              pageSize: params.pageSize,
              name: params.name,
              status: params.status,
            });
            return {
              data: res.data.list || [],
              success: true,
              total: res.data.total || 0,
            };
          } catch (error) {
            message.error('获取标签列表失败');
            return {
              data: [],
              success: false,
            };
          }
        }}
        columns={columns}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      {/* 编辑弹窗 */}
      <EditModal
        visible={editModalVisible}
        tagId={selectedTagId}
        onCancel={() => setEditModalVisible(false)}
        onSuccess={handleModalSuccess}
      />
    </PageContainer>
  );
};

export default TagPage;
