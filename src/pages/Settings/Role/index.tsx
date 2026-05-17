import { deleteRole, getRoleList, updateRole } from '@/services/role';
import type { RoleInfo } from '@/types';
import {
  DeleteOutlined,
  PlusOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Button, message, Popconfirm, Switch } from 'antd';
import React, { useRef, useState } from 'react';
import EditModal from './components/EditModal';

const RoleManagement: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const { refreshRoleList } = useModel('role');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<RoleInfo | null>(null);

  const handleEdit = (record: RoleInfo) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRole(id);
      message.success('删除成功');
      actionRef.current?.reload();
      // 刷新全局角色状态
      refreshRoleList();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleStatusChange = async (record: RoleInfo, checked: boolean) => {
    try {
      await updateRole({
        id: record.id,
        status: checked ? 1 : 0,
      });
      message.success(`${record.name} 状态更新为${checked ? '启用' : '禁用'}`);
      actionRef.current?.reload();
      // 刷新全局角色状态
      refreshRoleList();
    } catch (error) {
      message.error('状态更新失败');
    }
  };

  const columns: ProColumns<RoleInfo>[] = [
    {
      title: '角色ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
    {
      title: '角色名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '角色标识',
      dataIndex: 'code',
      width: 150,
      search: false,
    },
    {
      title: '角色状态',
      dataIndex: 'status',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '角色备注描述',
      dataIndex: 'remark',
      search: false,
      ellipsis: true,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      search: false,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        <Button
          key="permission"
          type="link"
          size="small"
          icon={<SafetyOutlined />}
          onClick={() => handleEdit(record)}
        >
          分配权限
        </Button>,
        <Popconfirm
          key="delete"
          title="确认删除该角色？"
          onConfirm={() => handleDelete(record.id)}
        >
          <Button type="link" danger size="small" icon={<DeleteOutlined />}>
            删除
          </Button>
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer breadcrumbRender={false}>
      <ProTable<RoleInfo>
        headerTitle="角色列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setCurrentRecord(null);
              setModalVisible(true);
            }}
          >
            新增角色
          </Button>,
        ]}
        request={async (params) => {
          const res = await getRoleList(params);
          return {
            data: res.list || [],
            success: true,
            total: res.total || 0,
          };
        }}
        columns={columns}
      />

      <EditModal
        visible={modalVisible}
        currentRecord={currentRecord}
        onVisibleChange={(visible) => {
          setModalVisible(visible);
          if (!visible) setCurrentRecord(null);
        }}
        onSuccess={() => {
          setCurrentRecord(null);
          // 刷新全局角色状态
          refreshRoleList();
        }}
        actionRef={actionRef}
      />
    </PageContainer>
  );
};

export default RoleManagement;
