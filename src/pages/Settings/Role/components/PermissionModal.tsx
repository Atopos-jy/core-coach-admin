/**
 * 角色权限配置弹窗
 */

import { fillPermissionDepsByIds } from '@/constants/permissionDeps';
import { assignRolePermissions, getRoleDetail } from '@/services/role';
import type { RolePermissionItem } from '@/types';
import { useModel } from '@umijs/max';
import { Button, Input, message, Modal, Space, Spin, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { useEffect, useMemo, useState } from 'react';

interface PermissionModalProps {
  visible: boolean;
  roleId: number | null;
  roleName: string;
  onCancel: () => void;
  onSuccess: () => void;
}

const PermissionModal: React.FC<PermissionModalProps> = ({
  visible,
  roleId,
  roleName,
  onCancel,
  onSuccess,
}) => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');

  const { menuTreeData, fetchMenuTree } = useModel('menu');
  const { permissionList, permissionTreeData, fetchAllPermissions } =
    useModel('apiPermission');

  // 菜单权限相关
  const [checkedMenuKeys, setCheckedMenuKeys] = useState<number[]>([]);

  // API 权限相关
  const [checkedPermissionKeys, setCheckedPermissionKeys] = useState<number[]>(
    [],
  );

  const loadData = async () => {
    setLoading(true);
    try {
      const [, , roleDetail] = await Promise.allSettled([
        fetchMenuTree(),
        fetchAllPermissions(),
        getRoleDetail(roleId!),
      ]);

      if (roleDetail.status === 'fulfilled') {
        const detail = roleDetail.value;

        // 从 menus 中提取 checked 的菜单 ID
        const getCheckedMenuIds = (menus: typeof detail.menus): number[] =>
          menus.reduce(
            (ids, menu) => [
              ...ids,
              ...(menu.checked ? [menu.id] : []),
              ...getCheckedMenuIds(menu.children || []),
            ],
            [] as number[],
          );
        setCheckedMenuKeys(getCheckedMenuIds(detail?.menus || []));

        // 从 permissions 中提取 checked 的 API 权限 ID（is_menu: false）
        const getCheckedPermIds = (perms: RolePermissionItem[]): number[] =>
          perms.reduce(
            (ids, perm) => [
              ...ids,
              ...(!perm.is_menu && perm.checked ? [perm.id] : []),
              ...getCheckedPermIds(perm.children || []),
            ],
            [] as number[],
          );
        setCheckedPermissionKeys(getCheckedPermIds(detail?.permissions || []));
      }
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setLoading(false);
    }
  };

  // 加载数据
  useEffect(() => {
    if (visible && roleId) {
      loadData();
    }
  }, [visible, roleId]);

  // 搜索过滤 API 权限树
  const filteredPermissionTreeData = useMemo((): DataNode[] => {
    if (!searchKeyword) return permissionTreeData;

    const keyword = searchKeyword.toLowerCase();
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
    return filterTree(permissionTreeData);
  }, [permissionTreeData, searchKeyword]);

  // 全选菜单
  const handleSelectAllMenus = () => {
    const getAllIds = (nodes: DataNode[]): number[] =>
      nodes.reduce(
        (ids, node) => [
          ...ids,
          node.key as number,
          ...getAllIds((node.children as DataNode[]) || []),
        ],
        [] as number[],
      );
    setCheckedMenuKeys(getAllIds(menuTreeData));
  };

  // 清空菜单
  const handleClearMenus = () => {
    setCheckedMenuKeys([]);
  };

  // 反选菜单
  const handleInvertMenus = () => {
    const getAllIds = (nodes: DataNode[]): number[] =>
      nodes.reduce(
        (ids, node) => [
          ...ids,
          node.key as number,
          ...getAllIds((node.children as DataNode[]) || []),
        ],
        [] as number[],
      );
    const allIds = getAllIds(menuTreeData);
    setCheckedMenuKeys(allIds.filter((id) => !checkedMenuKeys.includes(id)));
  };

  // 全选 API
  const handleSelectAllApis = () => {
    const getAllIds = (nodes: DataNode[]): number[] =>
      nodes.reduce(
        (ids, node) => [
          ...ids,
          ...(typeof node.key === 'number' &&
          !String(node.key).startsWith('category')
            ? [node.key]
            : []),
          ...getAllIds((node.children as DataNode[]) || []),
        ],
        [] as number[],
      );
    setCheckedPermissionKeys(getAllIds(permissionTreeData));
  };

  // 清空 API
  const handleClearApis = () => {
    setCheckedPermissionKeys([]);
  };

  // 反选 API
  const handleInvertApis = () => {
    const getAllIds = (nodes: DataNode[]): number[] =>
      nodes.reduce(
        (ids, node) => [
          ...ids,
          ...(typeof node.key === 'number' &&
          !String(node.key).startsWith('category')
            ? [node.key]
            : []),
          ...getAllIds((node.children as DataNode[]) || []),
        ],
        [] as number[],
      );
    const allIds = getAllIds(permissionTreeData);
    setCheckedPermissionKeys(
      allIds.filter((id) => !checkedPermissionKeys.includes(id)),
    );
  };

  // 保存
  const handleSave = async () => {
    if (!roleId) return;

    setSaving(true);
    try {
      // 自动补充依赖的列表权限
      const finalPermissions = fillPermissionDepsByIds(
        checkedPermissionKeys,
        permissionList,
      );

      await assignRolePermissions(roleId, checkedMenuKeys, finalPermissions);
      message.success('权限配置保存成功');
      onSuccess();
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={`角色权限配置 - ${roleName}`}
      open={visible}
      onCancel={onCancel}
      width={900}
      styles={{ body: { maxHeight: '75vh', overflow: 'auto' } }}
      footer={
        <Space>
          <Button onClick={onCancel}>取消</Button>
          <Button type="primary" onClick={handleSave} loading={saving}>
            保存
          </Button>
        </Space>
      }
      destroyOnHidden
    >
      <Spin spinning={loading}>
        {/* 操作栏 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 16,
            padding: '0 0 16px 0',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <Space>
            <Button size="small" onClick={handleSelectAllMenus}>
              菜单全选
            </Button>
            <Button size="small" onClick={handleInvertMenus}>
              菜单反选
            </Button>
            <Button size="small" onClick={handleClearMenus}>
              菜单清空
            </Button>
          </Space>
          <Space>
            <Button size="small" onClick={handleSelectAllApis}>
              API全选
            </Button>
            <Button size="small" onClick={handleInvertApis}>
              API反选
            </Button>
            <Button size="small" onClick={handleClearApis}>
              API清空
            </Button>
          </Space>
        </div>

        {/* 内容区域 */}
        <div style={{ display: 'flex', gap: 16 }}>
          {/* 左侧：菜单权限树 */}
          <div
            style={{
              flex: 1,
              border: '1px solid #f0f0f0',
              borderRadius: 4,
              padding: 16,
              maxHeight: 'calc(75vh - 160px)',
              overflow: 'auto',
            }}
          >
            <div style={{ fontWeight: 500, marginBottom: 12 }}>
              页面菜单权限
            </div>
            {menuTreeData.length > 0 ? (
              <Tree
                checkable
                defaultExpandAll
                checkedKeys={checkedMenuKeys}
                onCheck={(checked) => {
                  setCheckedMenuKeys(checked as number[]);
                }}
                treeData={menuTreeData}
              />
            ) : (
              <div style={{ color: '#999', textAlign: 'center', padding: 20 }}>
                暂无菜单数据
              </div>
            )}
          </div>

          {/* 右侧：API 权限树 */}
          <div
            style={{
              flex: 1,
              border: '1px solid #f0f0f0',
              borderRadius: 4,
              padding: 16,
              maxHeight: 'calc(75vh - 160px)',
              overflow: 'auto',
            }}
          >
            <div style={{ fontWeight: 500, marginBottom: 12 }}>接口API权限</div>
            <Input
              placeholder="搜索权限名称"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              style={{ marginBottom: 12 }}
              allowClear
            />
            {filteredPermissionTreeData.length > 0 ? (
              <Tree
                checkable
                defaultExpandAll
                checkedKeys={checkedPermissionKeys}
                onCheck={(checked) => {
                  const keys = (checked as React.Key[]).filter(
                    (k) => typeof k === 'number',
                  ) as number[];
                  setCheckedPermissionKeys(keys);
                }}
                treeData={filteredPermissionTreeData}
              />
            ) : (
              <div style={{ color: '#999', textAlign: 'center', padding: 20 }}>
                暂无API权限数据
              </div>
            )}
          </div>
        </div>
      </Spin>
    </Modal>
  );
};

export default PermissionModal;
