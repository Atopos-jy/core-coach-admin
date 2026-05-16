/**
 * 文件名: src/pages/Game/List/index.tsx
 * 功能: 游戏管理列表页面
 * 所属模块: 游戏管理
 * 核心作用: 展示游戏列表、管理游戏状态、批量操作、导出数据
 */

import {
  batchDeleteGames,
  deleteGame,
  exportGameList,
  getGameList,
  updateGameStatus,
} from '@/services/game';
import type { GameInfo, GameListParams } from '@/types/game';
import {
  DeleteOutlined,
  DownloadOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Button, Modal, Switch, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';

const GameList: React.FC = () => {
  const navigate = useNavigate();
  const actionRef = useRef<ActionType>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  /**
   * 处理游戏状态切换
   */
  const handleStatusChange = async (record: GameInfo, checked: boolean) => {
    try {
      await updateGameStatus(record.id, checked ? 1 : 0);
      message.success(`已${checked ? '启用' : '禁用'}游戏"${record.name}"`);
      actionRef.current?.reload();
    } catch (error) {
      message.error('状态更新失败');
    }
  };

  /**
   * 处理删除游戏
   */
  const handleDelete = (record: GameInfo) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除游戏"${record.name}"吗？此操作不可恢复。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteGame(record.id);
          message.success('删除成功');
          actionRef.current?.reload();
        } catch (error) {
          message.error('删除失败');
        }
      },
    });
  };

  /**
   * 批量删除游戏
   */
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的游戏');
      return;
    }

    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个游戏吗？此操作不可恢复。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await batchDeleteGames(selectedRowKeys as number[]);
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          actionRef.current?.reload();
        } catch (error) {
          message.error('批量删除失败');
        }
      },
    });
  };

  /**
   * 导出游戏列表
   */
  const handleExport = async () => {
    try {
      const params: GameListParams = {};
      const res = await exportGameList(params);
      const blob = new Blob([res as any], {
        type: 'application/vnd.ms-excel',
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `游戏列表_${dayjs().format('YYYYMMDD')}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error) {
      message.error('导出失败');
    }
  };

  const columns: ProColumns<GameInfo>[] = [
    {
      title: '游戏ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
    {
      title: '游戏名称',
      dataIndex: 'name',
      width: 150,
      ellipsis: true,
    },
    {
      title: '年龄段',
      dataIndex: 'age',
      width: 120,
      search: false,
    },
    {
      title: '游戏形式',
      dataIndex: 'gameType',
      width: 180,
      valueType: 'select',
      valueEnum: {
        循环式: { text: '循环式' },
        '奔跑/追逐类': { text: '奔跑/追逐类' },
        '反应/指令类': { text: '反应/指令类' },
        '模仿/表演类': { text: '模仿/表演类' },
        '角色扮演/情境类': { text: '角色扮演/情境类' },
        '障碍/路线类': { text: '障碍/路线类' },
      },
      render: (_, record) => {
        let color = 'default';
        if (record.gameType === '循环式') color = 'blue';
        else if (record.gameType === '奔跑/追逐类') color = 'orange';
        else if (record.gameType === '反应/指令类') color = 'green';
        else if (record.gameType === '模仿/表演类') color = 'purple';
        else if (record.gameType === '角色扮演/情境类') color = 'cyan';
        else if (record.gameType === '障碍/路线类') color = 'red';
        return <Tag color={color}>{record.gameType}</Tag>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      valueEnum: {
        0: { text: '禁用', status: 'Default' },
        1: { text: '启用', status: 'Success' },
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      valueType: 'dateRange',
      search: {
        transform: (value) => ({ createdAtRange: value }),
      },
      render: (_, record) => record.createdAt,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => [
        <a
          key="view"
          onClick={() => navigate(`/game/detail/${record.id}`)}
          style={{ color: '#1677ff' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#0d47a1')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#1677ff')}
        >
          <EyeOutlined /> 查看
        </a>,
        <a
          key="delete"
          onClick={() => handleDelete(record)}
          style={{ color: '#ff4d4f' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#cf1322')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#ff4d4f')}
        >
          <DeleteOutlined /> 删除
        </a>,
      ],
    },
  ];

  return (
    <PageContainer breadcrumbRender={false}>
      <ProTable<GameInfo>
        headerTitle="游戏管理"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="batch-delete"
            danger
            icon={<DeleteOutlined />}
            disabled={selectedRowKeys.length === 0}
            onClick={handleBatchDelete}
          >
            批量删除
          </Button>,
          <Button
            key="export"
            icon={<DownloadOutlined />}
            onClick={handleExport}
          >
            批量导出
          </Button>,
        ]}
        request={async (params) => {
          const res = await getGameList(params as GameListParams);
          return {
            data: res.list || [],
            success: true,
            total: res.total || 0,
          };
        }}
        columns={columns}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        scroll={{ x: 1500 }}
      />
    </PageContainer>
  );
};

export default GameList;
