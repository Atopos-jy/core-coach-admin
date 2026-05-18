import { createRole, updateRole } from '@/services/role';
import type { MenuInfo, RoleInfo } from '@/types';
import type { ActionType } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { message, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: RoleInfo | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
  actionRef: React.MutableRefObject<ActionType | undefined>;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onVisibleChange,
  onSuccess,
  actionRef,
}) => {
  const { menuList, loading, fetchMenuList } = useModel('menu');
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>(
    currentRecord?.permissions || [],
  );
  const [menuTreeData, setMenuTreeData] = useState<DataNode[]>([]);

  // 将菜单数据转换为树形结构
  const convertMenuToTreeData = (menus: MenuInfo[]): DataNode[] => {
    return menus.map((menu) => ({
      title: menu.name,
      key: menu.permission || menu.path || `menu-${menu.id}`,
      children: menu.children ? convertMenuToTreeData(menu.children) : [],
    }));
  };

  // 加载菜单数据
  useEffect(() => {
    if (visible) {
      // 从全局状态获取菜单数据
      if (menuList.length > 0) {
        const treeData = convertMenuToTreeData(menuList);
        setMenuTreeData(treeData);
      } else {
        // 如果全局状态没有数据，则加载
        fetchMenuList().then((res) => {
          if (res && res.length > 0) {
            const treeData = convertMenuToTreeData(res);
            setMenuTreeData(treeData);
          }
        });
      }

      // 设置当前角色的权限
      if (currentRecord?.permissions) {
        setCheckedKeys(currentRecord.permissions);
      } else {
        setCheckedKeys([]);
      }
    }
  }, [visible, currentRecord, menuList, fetchMenuList]);

  return (
    <ModalForm
      title={currentRecord ? `编辑角色 - ${currentRecord.name}` : '新增角色'}
      open={visible}
      width={800}
      onOpenChange={(open) => {
        onVisibleChange(open);
        if (!open) {
          setCheckedKeys([]);
        }
      }}
      modalProps={{
        destroyOnClose: true,
      }}
      initialValues={
        currentRecord
          ? {
              name: currentRecord.name,
              code: currentRecord.code,
              remark: currentRecord.remark,
              status: currentRecord.status,
            }
          : {
              status: 1,
            }
      }
      onFinish={async (formValues) => {
        try {
          const data = {
            ...formValues,
            permissions: checkedKeys as string[],
          };
          if (currentRecord) {
            await updateRole({ ...data, id: currentRecord.id });
            message.success('修改成功');
          } else {
            await createRole(data);
            message.success('新增成功');
          }
          onVisibleChange(false);
          actionRef.current?.reload();
          onSuccess();
          return true;
        } catch (error) {
          message.error(currentRecord ? '修改失败' : '新增失败');
          return false;
        }
      }}
    >
      <ProFormText
        name="name"
        label="角色名称"
        placeholder="请输入角色名称"
        rules={[{ required: true, message: '请输入角色名称' }]}
      />
      <ProFormText
        name="code"
        label="角色标识"
        placeholder="请输入角色标识，如：content_admin"
        rules={[{ required: true, message: '请输入角色标识' }]}
        disabled={!!currentRecord}
      />
      <ProFormTextArea
        name="remark"
        label="角色描述"
        placeholder="请输入角色描述"
        fieldProps={{
          rows: 3,
        }}
      />
      <ProFormSwitch
        name="status"
        label="角色状态"
        fieldProps={{
          checkedChildren: '启用',
          unCheckedChildren: '禁用',
        }}
        convertValue={(value) => value === 1}
        transform={(value) => ({ status: value ? 1 : 0 })}
      />

      <div style={{ marginTop: 24 }}>
        <div style={{ marginBottom: 12, fontWeight: 500 }}>
          菜单权限
          <span
            style={{
              fontSize: 12,
              color: '#999',
              fontWeight: 'normal',
              marginLeft: 8,
            }}
          >
            勾选后该角色可访问对应的菜单页面
          </span>
        </div>
        <div
          style={{
            border: '1px solid #d9d9d9',
            borderRadius: 4,
            padding: 16,
            maxHeight: 400,
            overflow: 'auto',
            background: '#fafafa',
          }}
        >
          {loading ? (
            <div style={{ textAlign: 'center', padding: 20 }}>加载中...</div>
          ) : menuTreeData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 20, color: '#999' }}>
              暂无菜单数据
            </div>
          ) : (
            <Tree
              checkable
              defaultExpandAll
              checkedKeys={checkedKeys}
              onCheck={(checked) => {
                setCheckedKeys(checked as React.Key[]);
              }}
              treeData={menuTreeData}
            />
          )}
        </div>
      </div>
    </ModalForm>
  );
};

export default EditModal;
