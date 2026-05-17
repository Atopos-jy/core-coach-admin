import {
  deleteMenu,
  getMenuList,
  updateMenu,
  updateMenuSort,
} from '@/services/menu';
import type { MenuInfo, MenuListParams } from '@/types';
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  PlusOutlined,
  SaveOutlined,
  UpOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Button, InputNumber, message, Popconfirm, Switch, Tag } from 'antd';
import React, { useRef, useState } from 'react';
import EditModal from './components/EditModal';

const MenuList: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const { refreshMenuList } = useModel('menu');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MenuInfo | null>(null);
  const [menuList, setMenuList] = useState<MenuInfo[]>([]);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);

  const fetchMenuList = async (params?: MenuListParams) => {
    try {
      const res = await getMenuList(params);
      setMenuList(res);
      // 同时刷新全局状态
      refreshMenuList();
      return { data: res, success: true };
    } catch (error) {
      console.error('获取菜单列表失败');
      return { data: [], success: false };
    }
  };

  const handleEdit = (record: MenuInfo) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMenu(id);
      message.success('删除成功');
      fetchMenuList();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleAdd = (parentId?: number) => {
    setCurrentRecord(
      parentId
        ? ({ parentId, status: 1, sort: 0 } as unknown as MenuInfo)
        : null,
    );
    setModalVisible(true);
  };

  const handleSortChange = async (record: MenuInfo, newSort: number) => {
    try {
      await updateMenuSort({ id: record.id, sort: newSort });
      message.success('排序更新成功');
      fetchMenuList();
    } catch (error) {
      console.error('排序更新失败');
    }
  };

  const handleStatusChange = async (record: MenuInfo, checked: boolean) => {
    try {
      await updateMenu({
        id: record.id,
        status: checked ? 1 : 0,
      });
      message.success('状态更新成功');
      fetchMenuList();
    } catch (error) {
      console.error('状态更新失败');
    }
  };

  const columns: ProColumns<MenuInfo>[] = [
    {
      title: '菜单名称',
      dataIndex: 'name',
      width: 200,
      ellipsis: true,
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '目录', value: 'directory' },
          { label: '菜单', value: 'menu' },
        ],
      },
      render: (_, record) => {
        const typeMap: Record<string, { label: string; color: string }> = {
          directory: { label: '目录', color: 'blue' },
          menu: { label: '菜单', color: 'green' },
        };
        const type = typeMap[record.type] || {
          label: record.type,
          color: 'default',
        };
        return <Tag color={type.color}>{type.label}</Tag>;
      },
    },
    {
      title: '排序',
      dataIndex: 'sort',
      width: 120,
      render: (_, record) => (
        <InputNumber
          size="small"
          value={record.sort}
          min={0}
          onChange={(value) => handleSortChange(record, value || 0)}
          style={{ width: 80 }}
        />
      ),
    },
    {
      title: '权限标识',
      dataIndex: 'permission',
      width: 200,
      ellipsis: true,
      search: false,
    },
    {
      title: '组件路径',
      dataIndex: 'componentPath',
      width: 200,
      ellipsis: true,
      search: false,
    },
    {
      title: '状态',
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
      title: '操作',
      valueType: 'option',
      width: 200,
      render: (_, record) => [
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 修改
        </a>,
        <a key="add" onClick={() => handleAdd(record.id)}>
          <PlusOutlined /> 新增
        </a>,
        <Popconfirm
          key="delete"
          title="确认删除？"
          description="删除后无法恢复"
          onConfirm={() => handleDelete(record.id)}
        >
          <a style={{ color: '#ff4d4f' }}>
            <DeleteOutlined /> 删除
          </a>
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer breadcrumbRender={false}>
      <ProTable<MenuInfo>
        headerTitle="菜单列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleAdd()}
          >
            新增
          </Button>,
          <Button key="save" icon={<SaveOutlined />}>
            保存排序
          </Button>,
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
            {expandedKeys.length > 0 ? '折叠' : '展开/折叠'}
          </Button>,
        ]}
        request={async (params) => {
          return fetchMenuList(params as MenuListParams);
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
          fetchMenuList();
        }}
      />
    </PageContainer>
  );
};

export default MenuList;
