/**
 * API 权限管理页面
 * 左侧：菜单树  右侧：当前菜单关联的 API 权限列表
 */

import {
  deleteApiPermission,
  getApiPermissionList,
} from '@/services/apiPermission';
import { getMenuPermissions } from '@/services/menu';
import type { ApiPermissionItem, MenuInfo } from '@/types';
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  PlusOutlined,
  SearchOutlined,
  UpOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProCard, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, Input, message, Popconfirm, Switch, Tag, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import EditModal from './components/EditModal';

const ApiPermissionManagement: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<ApiPermissionItem | null>(
    null,
  );

  const { menuList, menuTreeData, fetchMenuTree } = useModel('menu');

  // 菜单树相关状态
  const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
  const [searchMenu, setSearchMenu] = useState('');

  useEffect(() => {
    fetchMenuTree();
  }, []);

  useEffect(() => {
    actionRef.current?.reload();
  }, [selectedMenuId]);

  // 搜索过滤菜单树
  const filteredMenuTreeData = useMemo((): DataNode[] => {
    if (!searchMenu) return menuTreeData;

    const keyword = searchMenu.toLowerCase();
    const filterTree = (nodes: DataNode[]): DataNode[] => {
      return nodes
        .map((node) => {
          const title = node.title as string;
          const children = (node.children as DataNode[]) || [];
          const filteredChildren = filterTree(children);
          const selfMatch = title.toLowerCase().includes(keyword);
          if (selfMatch || filteredChildren.length > 0) {
            return {
              ...node,
              children: selfMatch ? children : filteredChildren,
            };
          }
          return null;
        })
        .filter(Boolean) as DataNode[];
    };
    return filterTree(menuTreeData);
  }, [menuTreeData, searchMenu]);

  const handleEdit = (record: ApiPermissionItem) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteApiPermission(id);
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const HttpMethodColorMap: Record<string, string> = {
    GET: 'green',
    POST: 'blue',
    PUT: 'orange',
    DELETE: 'red',
    PATCH: 'purple',
  };

  const columns: ProColumns<ApiPermissionItem>[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 60,
      search: false,
    },
    {
      title: '权限名称',
      dataIndex: 'permission_name',
      width: 180,
    },
    {
      title: '请求方法',
      dataIndex: 'http_function',
      width: 90,
      search: false,
      render: (_, record) => (
        <Tag color={HttpMethodColorMap[record.http_function] || 'default'}>
          {record.http_function}
        </Tag>
      ),
    },
    {
      title: '请求路径',
      dataIndex: 'http_path',
      width: 250,
      search: false,
      ellipsis: true,
    },
    {
      title: '权限标识',
      dataIndex: 'permission_key',
      width: 200,
      search: false,
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      search: false,
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          disabled={!access.hasPermission('admin:permission:status')}
          checkedChildren="启用"
          unCheckedChildren="禁用"
        />
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 120,
      fixed: 'right',
      render: (_, record) => [
        access.hasPermission('admin:permission:update') && (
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
        access.hasPermission('admin:permission:delete') && (
          <Popconfirm
            key="delete"
            title="确认删除该 API 权限？"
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

  return (
    <PageContainer breadcrumbRender={false}>
      <div style={{ display: 'flex', gap: 16, height: '100%' }}>
        {/* 左侧：菜单树 */}
        <ProCard
          title="菜单列表"
          bordered
          style={{ width: 280, flexShrink: 0 }}
          bodyStyle={{ padding: 0 }}
          extra={
            <Button
              type="text"
              size="small"
              icon={expandedKeys.length > 0 ? <UpOutlined /> : <DownOutlined />}
              onClick={() => {
                if (expandedKeys.length > 0) {
                  setExpandedKeys([]);
                } else {
                  const getAllKeys = (menus: MenuInfo[]): number[] => {
                    return menus.reduce((keys: number[], menu) => {
                      keys.push(menu.id);
                      if (menu.children) {
                        keys.push(...getAllKeys(menu.children));
                      }
                      return keys;
                    }, []);
                  };
                  setExpandedKeys(getAllKeys(menuList));
                }
              }}
            />
          }
        >
          {/* 搜索框 */}
          <div style={{ padding: '12px 16px' }}>
            <Input
              placeholder="搜索菜单"
              prefix={<SearchOutlined />}
              value={searchMenu}
              onChange={(e) => setSearchMenu(e.target.value)}
              allowClear
              size="small"
            />
          </div>

          {/* 菜单树 */}
          <div
            style={{ padding: '0 16px 12px', maxHeight: 500, overflow: 'auto' }}
          >
            {filteredMenuTreeData.length > 0 ? (
              <Tree
                showLine
                expandedKeys={expandedKeys}
                onExpand={(keys) => setExpandedKeys(keys)}
                selectedKeys={selectedMenuId !== null ? [selectedMenuId] : []}
                onSelect={(keys) => {
                  const key = keys[0] as number | undefined;
                  setSelectedMenuId(key ?? null);
                }}
                treeData={filteredMenuTreeData}
              />
            ) : (
              <div style={{ color: '#999', textAlign: 'center', padding: 20 }}>
                暂无菜单数据
              </div>
            )}
          </div>
        </ProCard>

        {/* 右侧：API 权限列表 */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <ProTable<ApiPermissionItem>
            headerTitle={
              selectedMenuId !== null
                ? `菜单 ID: ${selectedMenuId} - API 权限列表`
                : '全部 API 权限'
            }
            actionRef={actionRef}
            rowKey="id"
            search={false}
            toolBarRender={() => [
              access.hasPermission('admin:permission:create') && (
                <Button
                  key="add"
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => {
                    setCurrentRecord(null);
                    setModalVisible(true);
                  }}
                >
                  新增 API 权限
                </Button>
              ),
            ]}
            request={async (params) => {
              if (selectedMenuId === null) {
                const res = await getApiPermissionList({
                  page: params.current,
                  page_size: params.pageSize,
                });
                return {
                  data: res?.list || [],
                  success: true,
                  total: res?.total || 0,
                };
              }

              // 递归收集当前菜单及其所有子菜单的 ID
              const collectMenuIds = (
                menus: MenuInfo[],
                targetId: number,
              ): number[] => {
                for (const menu of menus) {
                  if (menu.id === targetId) {
                    const ids = [menu.id];
                    const collectChildren = (children?: MenuInfo[]) => {
                      if (!children) return;
                      for (const child of children) {
                        ids.push(child.id);
                        collectChildren(child.children);
                      }
                    };
                    collectChildren(menu.children);
                    return ids;
                  }
                  if (menu.children) {
                    const found = collectMenuIds(menu.children, targetId);
                    if (found.length > 0) return found;
                  }
                }
                return [];
              };

              const menuIds = collectMenuIds(menuList, selectedMenuId);
              const results = await Promise.all(
                menuIds.map((id) => getMenuPermissions(id)),
              );
              const list = results.filter((res) => Array.isArray(res)).flat();
              return {
                data: list,
                success: true,
                total: list.length,
              };
            }}
            columns={columns}
          />
        </div>
      </div>

      <EditModal
        visible={modalVisible}
        currentRecord={currentRecord}
        onVisibleChange={(visible) => {
          setModalVisible(visible);
          if (!visible) setCurrentRecord(null);
        }}
        onSuccess={() => {
          setCurrentRecord(null);
          actionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default ApiPermissionManagement;
