import {
  deleteAdmin,
  getAdminList,
  resetAdminPassword,
  updateAdmin,
} from '@/services/admin';
import type { AdminInfo } from '@/types';
import {
  DeleteOutlined,
  EditOutlined,
  KeyOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Button, message, Modal, Popconfirm, Switch, Tag } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import EditModal from './components/EditModal';

const AdminManagement: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const { roleList, fetchRoleList } = useModel('role');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<AdminInfo | null>(null);
  const [roleMap, setRoleMap] = useState<
    Record<string, { text: string; color: string }>
  >({});

  // 加载角色数据并构建映射
  useEffect(() => {
    fetchRoleList().then((list) => {
      const map: Record<string, { text: string; color: string }> = {};
      const colors = [
        'orange',
        'blue',
        'cyan',
        'purple',
        'green',
        'red',
        'volcano',
        'gold',
      ];
      list.forEach((role, index) => {
        map[role.code] = {
          text: role.name,
          color: colors[index % colors.length],
        };
      });
      setRoleMap(map);
    });
  }, [fetchRoleList]);

  const handleEdit = (record: AdminInfo) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAdmin(id);
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleResetPassword = async (id: number) => {
    Modal.confirm({
      title: '确认重置密码',
      content: '确定要重置该管理员的密码吗？密码将重置为默认密码：123456',
      okText: '确定重置',
      okButtonProps: { danger: true },
      cancelText: '取消',
      onOk: async () => {
        try {
          await resetAdminPassword(id);
          message.success('密码已重置为默认密码：123456');
        } catch (error) {
          message.error('重置失败');
        }
      },
    });
  };

  const handleStatusChange = async (record: AdminInfo, checked: boolean) => {
    try {
      await updateAdmin({
        id: record.id,
        status: checked ? 1 : 0,
      });
      message.success(
        `${record.realName} 状态更新为${checked ? '正常' : '禁用'}`,
      );
      actionRef.current?.reload();
    } catch (error) {
      message.error('状态更新失败');
    }
  };

  const columns: ProColumns<AdminInfo>[] = [
    {
      title: '管理员ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
    {
      title: '登录账号',
      dataIndex: 'username',
      width: 120,
    },
    {
      title: '真实姓名',
      dataIndex: 'realName',
      width: 100,
      search: false,
    },
    {
      title: '所属角色',
      dataIndex: 'role',
      width: 120,
      valueType: 'select',
      request: async () => {
        // 从全局状态获取角色列表
        const list = roleList.length > 0 ? roleList : await fetchRoleList();
        return list.map((role) => ({
          label: role.name,
          value: role.code,
        }));
      },
      render: (_, record) => {
        const role = roleMap[record.role] || {
          text: record.role,
          color: 'default',
        };
        return <Tag color={role.color}>{role.text}</Tag>;
      },
    },
    {
      title: '联系邮箱',
      dataIndex: 'email',
      width: 150,
      search: false,
    },
    {
      title: '账号状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '正常', value: 1 },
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
      title: '最近登录时间',
      dataIndex: 'lastLoginTime',
      width: 160,
      search: false,
      render: (text) => text || '-',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 160,
      search: false,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        <Button
          key="edit"
          type="link"
          size="small"
          icon={<EditOutlined />}
          onClick={() => handleEdit(record)}
        >
          编辑
        </Button>,
        <Button
          key="reset"
          type="link"
          size="small"
          icon={<KeyOutlined />}
          onClick={() => handleResetPassword(record.id)}
          style={{ color: '#faad14' }}
        >
          重置密码
        </Button>,
        <Popconfirm
          key="delete"
          title="确认删除该管理员？"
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
      <ProTable<AdminInfo>
        headerTitle="管理员列表"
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
            新增系统管理员
          </Button>,
        ]}
        request={async (params) => {
          const res = await getAdminList(params);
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
        }}
        actionRef={actionRef}
      />
    </PageContainer>
  );
};

export default AdminManagement;
