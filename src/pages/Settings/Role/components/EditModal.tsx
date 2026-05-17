import { createRole, updateRole } from '@/services/role';
import type { RoleInfo } from '@/types';
import type { ActionType } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Checkbox, Col, message, Row, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { useState } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: RoleInfo | null;
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
  actionRef: React.MutableRefObject<ActionType | undefined>;
}

// 权限树数据结构
const permissionTreeData: DataNode[] = [
  {
    title: '仪表盘',
    key: 'dashboard',
    children: [],
  },
  {
    title: '用户管理',
    key: 'user',
    children: [
      {
        title: '教练员管理',
        key: 'user.coach',
        children: [],
      },
      {
        title: '角色管理',
        key: 'user.role',
        children: [],
      },
      {
        title: '基础管理',
        key: 'user.basic',
        children: [],
      },
    ],
  },
  {
    title: '会员等级管理',
    key: 'level',
    children: [],
  },
  {
    title: '小程序体验管理',
    key: 'miniprogram',
    children: [
      {
        title: '体验记录',
        key: 'miniprogram.record',
        children: [],
      },
      {
        title: '体验配置',
        key: 'miniprogram.config',
        children: [],
      },
    ],
  },
  {
    title: '动作素材管理',
    key: 'action',
    children: [
      {
        title: '动作库管理',
        key: 'action.library',
        children: [],
      },
      {
        title: '素材规则管理',
        key: 'action.rule',
        children: [],
      },
    ],
  },
  {
    title: '游戏管理',
    key: 'game',
    children: [],
  },
];

// 操作权限选项
const actionPermissions = [
  { label: '查看', value: 'view' },
  { label: '新增', value: 'create' },
  { label: '编辑', value: 'edit' },
  { label: '删除', value: 'delete' },
  { label: '导入', value: 'import' },
  { label: '导出', value: 'export' },
  { label: '审核', value: 'audit' },
];

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  onVisibleChange,
  onSuccess,
  actionRef,
}) => {
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>(
    currentRecord?.permissions || [],
  );
  const [selectedActions, setSelectedActions] = useState<string[]>([]);

  return (
    <ModalForm
      title={`分配权限 - ${currentRecord?.name || '新增角色'}`}
      open={visible}
      width={1000}
      onOpenChange={(open) => {
        onVisibleChange(open);
        if (!open) {
          setCheckedKeys([]);
          setSelectedActions([]);
        }
      }}
      initialValues={currentRecord ?? { status: 1 }}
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
      <Row gutter={24}>
        <Col span={10}>
          <div style={{ marginBottom: 16 }}>
            <h4>菜单权限</h4>
            <div
              style={{
                border: '1px solid #d9d9d9',
                borderRadius: 4,
                padding: 12,
                maxHeight: 400,
                overflow: 'auto',
              }}
            >
              <Tree
                checkable
                defaultExpandAll
                checkedKeys={checkedKeys}
                onCheck={(checked) => {
                  setCheckedKeys(checked as React.Key[]);
                }}
                treeData={permissionTreeData}
              />
            </div>
          </div>
        </Col>
        <Col span={14}>
          <div style={{ marginBottom: 16 }}>
            <h4>
              按钮操作权限{' '}
              <span
                style={{ fontSize: 12, color: '#999', fontWeight: 'normal' }}
              >
                提示：勾选左侧菜单后，可配置对应的操作权限
              </span>
            </h4>
            <div
              style={{
                border: '1px solid #d9d9d9',
                borderRadius: 4,
                padding: 16,
                maxHeight: 400,
                overflow: 'auto',
              }}
            >
              {/* 用户管理 / 教练员管理 */}
              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    fontWeight: 500,
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 4,
                      height: 16,
                      backgroundColor: '#ff6b00',
                      marginRight: 8,
                    }}
                  />
                  用户管理 / 教练员管理
                </div>
                <Checkbox.Group
                  options={actionPermissions}
                  value={selectedActions}
                  onChange={(values) => setSelectedActions(values as string[])}
                />
              </div>

              {/* 小程序体验管理 / 体验记录 */}
              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    fontWeight: 500,
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 4,
                      height: 16,
                      backgroundColor: '#ff6b00',
                      marginRight: 8,
                    }}
                  />
                  小程序体验管理 / 体验记录
                </div>
                <Checkbox.Group options={actionPermissions} />
              </div>

              {/* 游戏管理 / 游戏列表 */}
              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    fontWeight: 500,
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 4,
                      height: 16,
                      backgroundColor: '#ff6b00',
                      marginRight: 8,
                    }}
                  />
                  游戏管理 / 游戏列表
                </div>
                <Checkbox.Group options={actionPermissions} />
              </div>

              {/* 素材库管理 / 素材列表 */}
              <div>
                <div
                  style={{
                    fontWeight: 500,
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 4,
                      height: 16,
                      backgroundColor: '#ff6b00',
                      marginRight: 8,
                    }}
                  />
                  素材库管理 / 素材列表
                </div>
                <Checkbox.Group options={actionPermissions} />
              </div>
            </div>
          </div>
        </Col>
      </Row>

      <ProFormText
        name="name"
        label="角色名称"
        placeholder="请输入角色名称"
        rules={[{ required: true, message: '请输入角色名称' }]}
        hidden
      />
      <ProFormText
        name="code"
        label="角色标识"
        placeholder="请输入角色标识"
        rules={[{ required: true, message: '请输入角色标识' }]}
        disabled={!!currentRecord}
        hidden
      />
      <ProFormTextArea
        name="remark"
        label="角色描述"
        placeholder="请输入角色描述"
        hidden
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
        hidden
      />
    </ModalForm>
  );
};

export default EditModal;
