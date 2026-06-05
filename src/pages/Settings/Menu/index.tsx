/**
 * 菜单管理页面
 */

import { useColumnPermission } from '@/hooks/useColumnPermission';
import { useDebounceFn } from '@/hooks/useDebounceFn';
import { getUserInfo as fetchUserInfo } from '@/services/login';
import { deleteMenu, getMenuTree, updateMenu } from '@/services/menu';
import type { MenuInfo } from '@/types';
import { setUserInfo } from '@/utils/storage';
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  PlusOutlined,
  UpOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, InputNumber, message, Popconfirm, Switch, Tag } from 'antd';
import React, { useRef, useState } from 'react';
import EditModal from './components/EditModal';

const MenuList: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const { refreshMenuTree } = useModel('menu');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MenuInfo | null>(null);
  const [menuList, setMenuList] = useState<MenuInfo[]>([]);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);

  const fetchMenuTree = async (params?: {
    keyword?: string;
    status?: number;
  }) => {
    try {
      const res = await getMenuTree(params);
      const list = res.list || [];
      setMenuList(list);
      refreshMenuTree();
      return { data: list, success: true };
    } catch (error) {
      console.error('获取菜单树失败');
      return { data: [], success: false };
    }
  };

  const handleAdd = () => {
    setCurrentRecord(null);
    setModalVisible(true);
  };

  const handleEdit = (record: MenuInfo) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMenu(id);
      message.success('删除成功');
      fetchMenuTree();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleSortChange = useDebounceFn(
    async (record: MenuInfo, newSort: number) => {
      try {
        await updateMenu(record.id, { sort: newSort });
        message.success('排序更新成功');
        actionRef.current?.reload();
      } catch (error) {
        console.error('排序更新失败');
      }
    },
    500,
  );

  const refreshLocalUserInfo = async () => {
    try {
      const res = await fetchUserInfo();
      setUserInfo(res.data);
    } catch {
      // 静默处理
    }
  };

  const handleStatusChange = async (record: MenuInfo, checked: boolean) => {
    try {
      await updateMenu(record.id, { status: checked ? 1 : 0 });
      message.success('状态更新成功');
      fetchMenuTree();
      await refreshLocalUserInfo();
      window.location.reload();
    } catch (error) {
      console.error('状态更新失败');
    }
  };

  const { filterColumns } = useColumnPermission({
    status: 'admin:menu:status',
    option: ['admin:menu:update', 'admin:menu:delete'],
  });

  const allColumns: ProColumns<MenuInfo>[] = [
    {
      title: '菜单名称',
      dataIndex: 'name',
      width: 200,
      ellipsis: true,
      fieldProps: {
        placeholder: '输入菜单名称搜索',
      },
    },
    {
      title: '类型',
      dataIndex: 'menu_type',
      width: 100,
      search: false,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '目录', value: 1 },
          { label: '菜单', value: 2 },
        ],
      },
      render: (_, record) => {
        const typeMap: Record<number, { label: string; color: string }> = {
          1: { label: '目录', color: 'blue' },
          2: { label: '菜单', color: 'green' },
        };
        const type = typeMap[record.menu_type];
        return type ? <Tag color={type.color}>{type.label}</Tag> : null;
      },
    },
    {
      title: '排序',
      dataIndex: 'sort',
      width: 120,
      search: false,
      render: (_, record) => (
        <InputNumber
          size="small"
          value={record.sort}
          min={0}
          disabled={!access.hasPermission('admin:menu:update')}
          onChange={(value) => handleSortChange(record, value || 0)}
          style={{ width: 80 }}
        />
      ),
    },
    {
      title: '路由路径',
      dataIndex: 'route_path',
      width: 200,
      ellipsis: true,
      search: false,
    },
    {
      title: '组件路径',
      dataIndex: 'component',
      width: 200,
      ellipsis: true,
      search: false,
    },
    {
      title: '图标',
      dataIndex: 'icon',
      width: 120,
      search: false,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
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
          disabled={!access.hasPermission('admin:menu:status')}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        access.hasPermission('admin:menu:update') && (
          <Button
            key="edit"
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
        ),
        access.hasPermission('admin:menu:delete') && (
          <Popconfirm
            key="delete"
            title="确认删除该菜单？"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        ),
      ],
    },
  ];

  const columns = filterColumns(allColumns);

  return (
    <PageContainer breadcrumbRender={false}>
      <ProTable<MenuInfo>
        headerTitle="菜单列表"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:menu:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
            >
              新建菜单
            </Button>
          ),
          <Button
            key="expand"
            icon={expandedKeys.length > 0 ? <UpOutlined /> : <DownOutlined />}
            onClick={() => {
              if (expandedKeys.length > 0) {
                setExpandedKeys([]);
              } else {
                setExpandedKeys(menuList.map((item) => item.id));
              }
            }}
          >
            {expandedKeys.length > 0 ? '折叠' : '展开'}
          </Button>,
        ]}
        request={async (params) => {
          const searchParams = {
            keyword: params.name,
            status: params.status,
          };
          return fetchMenuTree(searchParams);
        }}
        columns={columns}
        pagination={false}
        expandable={{
          expandedRowKeys: expandedKeys,
          onExpand: (expanded, record) => {
            if (expanded) {
              setExpandedKeys([...expandedKeys, record.id]);
            } else {
              setExpandedKeys(expandedKeys.filter((key) => key !== record.id));
            }
          },
        }}
      />

      <EditModal
        visible={modalVisible}
        currentRecord={currentRecord}
        menuList={menuList}
        onVisibleChange={(visible) => {
          setModalVisible(visible);
          if (!visible) setCurrentRecord(null);
        }}
        onSuccess={() => {
          fetchMenuTree();
        }}
      />
    </PageContainer>
  );
};

export default MenuList;
