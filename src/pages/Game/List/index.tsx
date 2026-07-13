/**
 * 游戏列表页面
 */

import { useColumnPermission } from '@/hooks';
import {
  batchDeleteGamePlans,
  batchFavoriteGamePlans,
  deleteGamePlan,
  exportGamePlans,
  favoriteGamePlan,
  getGamePlans,
} from '@/services/game';
import type { GamePlanInfo, GamePlanListParams } from '@/types/game';
import { getTagColor } from '@/utils/tagColor';
import {
  DeleteOutlined,
  DownloadOutlined,
  EyeOutlined,
  StarOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel, useNavigate } from '@umijs/max';
import { Button, Modal, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';

const GameList: React.FC = () => {
  const access = useAccess();
  const navigate = useNavigate();
  const actionRef = useRef<ActionType>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { gameTypeEnum, loaded, fetchGameTypes } = useModel('game');

  useEffect(() => {
    if (!loaded) fetchGameTypes();
  }, []);

  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的游戏方案');
      return;
    }

    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个游戏方案吗？此操作不可恢复。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await batchDeleteGamePlans(selectedRowKeys as number[]);
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          actionRef.current?.reload();
        } catch (error) {
          // 拦截器统一处理错误提示
        }
      },
    });
  };

  const handleBatchFavorite = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要收藏的游戏方案');
      return;
    }

    try {
      const res = await batchFavoriteGamePlans(selectedRowKeys as number[]);
      message.success(`成功收藏 ${res.success_count} 个游戏方案`);
      setSelectedRowKeys([]);
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleExport = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要导出的游戏方案');
      return;
    }
    if (selectedRowKeys.length > 10) {
      message.warning('一次最多导出 10 个游戏方案');
      return;
    }

    try {
      const res = await exportGamePlans(selectedRowKeys as number[]);
      const blob = new Blob([res as any], { type: 'application/zip' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `游戏方案_${dayjs().format('YYYYMMDD')}.zip`;
      a.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleDelete = (record: GamePlanInfo) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除游戏"${record.game_name}"吗？此操作不可恢复。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteGamePlan(record.id);
          message.success('删除成功');
          actionRef.current?.reload();
        } catch (error) {
          // 拦截器统一处理错误提示
        }
      },
    });
  };

  const handleFavorite = async (record: GamePlanInfo) => {
    try {
      await favoriteGamePlan(record.id);
      message.success('收藏成功');
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const { filterColumns } = useColumnPermission({
    option: ['admin:game:detail', 'admin:game:favorite', 'admin:game:delete'],
  });

  const allColumns: ProColumns<GamePlanInfo>[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '游戏名称',
      dataIndex: 'game_name',
      width: 200,
      ellipsis: true,
    },
    {
      title: '游戏形式',
      dataIndex: 'game_type',
      width: 120,
      valueType: 'select',
      valueEnum: gameTypeEnum,
      render: (_, record) => (
        <Tag color={getTagColor(record.game_type)}>{record.game_type}</Tag>
      ),
    },
    {
      title: '年龄段',
      dataIndex: 'age',
      width: 100,
      search: false,
    },
    {
      title: '收藏人',
      dataIndex: 'user_nick_name',
      width: 160,
      search: false,
      render: (_, record) => {
        const name = record.user_nick_name || '-';
        return `${name} (ID: ${record.user_id})`;
      },
    },
    {
      title: '收藏状态',
      dataIndex: 'is_admin_collected',
      width: 100,
      search: false,
      render: (_, record) =>
        record.is_admin_collected === 1 ? (
          <Tag color="gold">已收藏</Tag>
        ) : (
          <Tag>未收藏</Tag>
        ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      search: false,
      render: (_, record) =>
        record.created_at
          ? dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss')
          : '-',
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        access.hasPermission('admin:game:detail') && (
          <a
            key="view"
            onClick={() => navigate(`/game/detail/${record.id}`)}
            style={{ color: '#1677ff' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#0d47a1')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1677ff')}
          >
            <EyeOutlined /> 查看
          </a>
        ),
        access.hasPermission('admin:game:favorite') &&
          record.is_admin_collected !== 1 && (
            <a
              key="favorite"
              onClick={() => handleFavorite(record)}
              style={{ color: '#faad14' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#d48806')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#faad14')}
            >
              <StarOutlined /> 收藏
            </a>
          ),
        access.hasPermission('admin:game:delete') && (
          <a
            key="delete"
            onClick={() => handleDelete(record)}
            style={{ color: '#ff4d4f' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#cf1322')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#ff4d4f')}
          >
            <DeleteOutlined /> 删除
          </a>
        ),
      ],
    },
  ];

  const columns = filterColumns(allColumns);

  return (
    <PageContainer breadcrumbRender={false}>
      <ProTable<GamePlanInfo>
        headerTitle="游戏方案"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:game:batch-favorite') && (
            <Button
              key="batch-favorite"
              icon={<StarOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleBatchFavorite}
            >
              批量收藏
            </Button>
          ),
          access.hasPermission('admin:game:batch-delete') && (
            <Button
              key="batch-delete"
              danger
              icon={<DeleteOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleBatchDelete}
            >
              批量删除
            </Button>
          ),
          access.hasPermission('admin:game:export') && (
            <Button
              key="export"
              icon={<DownloadOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleExport}
            >
              批量导出
            </Button>
          ),
        ]}
        request={async (params) => {
          const queryParams: GamePlanListParams = {
            game_name: params.game_name,
            game_type: params.game_type,
            page: params.current,
            page_size: params.pageSize,
          };
          const res = await getGamePlans(queryParams);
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
        scroll={{ x: 1200 }}
      />
    </PageContainer>
  );
};

export default GameList;
