import { useColumnPermission } from '@/hooks/useColumnPermission';
import { deleteMusic, getMusicList, updateMusicStatus } from '@/services/music';
import type { MusicItem, MusicListParams } from '@/types/music';
import {
  DeleteOutlined,
  EditOutlined,
  PauseCircleOutlined,
  PlayCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import { Button, Popconfirm, Switch, message } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import EditModal from './components/EditModal';

const MusicPage: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MusicItem | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  const handlePlayToggle = (record: MusicItem) => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.onended = () => setPlayingId(null);
    }
    const audio = audioRef.current;
    if (playingId === record.id) {
      audio.pause();
      setPlayingId(null);
    } else {
      if (playingId !== null) audio.pause();
      audio.src = record.music_url;
      audio.play().catch((err) => {
        setPlayingId(null);
        message.error(`播放失败: ${err.message}`);
      });
      setPlayingId(record.id);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMusic(id);
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleStatusChange = async (record: MusicItem, checked: boolean) => {
    try {
      await updateMusicStatus(record.id, checked ? 1 : 0);
      message.success(
        `${record.music_name} 状态更新为${checked ? '启用' : '禁用'}`,
      );
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const { filterColumns } = useColumnPermission({
    status: 'admin:music:status',
    option: ['admin:music:update', 'admin:music:delete'],
  });

  const allColumns: ProColumns<MusicItem>[] = [
    {
      title: '音乐ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
    {
      title: '音乐名称',
      dataIndex: 'music_name',
      width: 180,
    },
    {
      title: '时长',
      dataIndex: 'duration',
      width: 100,
      search: false,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      valueEnum: {
        0: { text: '禁用', status: 'default' },
        1: { text: '启用', status: 'success' },
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          disabled={!access.hasPermission('admin:music:status')}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      search: false,
      valueType: 'dateTime',
    },
    {
      title: '试听',
      width: 80,
      search: false,
      render: (_, record) => (
        <Button
          type="text"
          icon={
            playingId === record.id ? (
              <PauseCircleOutlined style={{ fontSize: 20 }} />
            ) : (
              <PlayCircleOutlined style={{ fontSize: 20 }} />
            )
          }
          onClick={() => handlePlayToggle(record)}
        />
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 160,
      fixed: 'right',
      render: (_, record) => [
        access.hasPermission('admin:music:update') && (
          <a
            key="edit"
            onClick={() => {
              setCurrentRecord(record);
              setModalVisible(true);
            }}
          >
            <EditOutlined /> 修改
          </a>
        ),
        access.hasPermission('admin:music:delete') && (
          <Popconfirm
            key="delete"
            title="确认删除该音乐？"
            onConfirm={() => handleDelete(record.id)}
          >
            <a style={{ color: '#ff4d4f' }}>
              <DeleteOutlined /> 删除
            </a>
          </Popconfirm>
        ),
      ],
    },
  ];

  const columns = filterColumns(allColumns);

  return (
    <PageContainer>
      <ProTable<MusicItem>
        headerTitle="音乐列表"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:music:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setCurrentRecord(null);
                setModalVisible(true);
              }}
            >
              新增
            </Button>
          ),
        ]}
        request={async (params) => {
          const res = await getMusicList({
            page: params.current,
            size: params.pageSize,
            music_name: params.music_name,
            status: params.status,
          } as MusicListParams);
          return {
            data: res?.list || [],
            success: true,
            total: res?.list?.length || 0,
          };
        }}
        columns={columns}
      />

      <EditModal
        open={modalVisible}
        record={currentRecord}
        onCancel={() => {
          setModalVisible(false);
          setCurrentRecord(null);
        }}
        onSuccess={() => {
          setModalVisible(false);
          setCurrentRecord(null);
          actionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default MusicPage;
