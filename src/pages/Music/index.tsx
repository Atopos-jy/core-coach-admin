import {
  createMusic,
  deleteMusic,
  getMusicList,
  updateMusic,
  updateMusicStatus,
  uploadMusic,
} from '@/services/music';
import type {
  MusicItem,
  MusicListParams,
  UploadMusicResponse,
} from '@/types/music';
import {
  PauseCircleOutlined,
  PlayCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type {
  ActionType,
  ProColumns,
  ProFormInstance,
} from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProFormSelect,
  ProFormText,
  ProTable,
} from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import type { UploadFile } from 'antd';
import { Button, Popconfirm, Switch, Upload, message } from 'antd';
import React, { useEffect, useRef, useState } from 'react';

const MusicPage: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const formRef = useRef<ProFormInstance>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MusicItem | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploadResult, setUploadResult] = useState<UploadMusicResponse | null>(
    null,
  );
  const [uploading, setUploading] = useState(false);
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
      audio.play().catch(() => setPlayingId(null));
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

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await uploadMusic(formData);
      setUploadResult(res);
      // 自动回填时长
      formRef.current?.setFieldsValue({ duration: res.duration });
      message.success('文件上传成功');
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setUploading(false);
    }
  };

  const columns: ProColumns<MusicItem>[] = [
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
              <PauseCircleOutlined />
            ) : (
              <PlayCircleOutlined />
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
            修改
          </a>
        ),
        access.hasPermission('admin:music:delete') && (
          <Popconfirm
            key="delete"
            title="确认删除该音乐？"
            onConfirm={() => handleDelete(record.id)}
          >
            <a style={{ color: '#ff4d4f' }}>删除</a>
          </Popconfirm>
        ),
      ],
    },
  ];

  return (
    <PageContainer>
      <ProTable<MusicItem>
        headerTitle="音乐列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:music:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setCurrentRecord(null);
                setFileList([]);
                setUploadResult(null);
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

      <ModalForm
        title={currentRecord ? '编辑音乐' : '新增音乐'}
        formRef={formRef}
        open={modalVisible}
        onOpenChange={(open) => {
          setModalVisible(open);
          if (!open) {
            setCurrentRecord(null);
            setFileList([]);
            setUploadResult(null);
          }
        }}
        initialValues={currentRecord ?? { status: 1 }}
        onFinish={async (formValues) => {
          if (!currentRecord) {
            if (!uploadResult) {
              message.error('请先上传音乐文件');
              return false;
            }
            await createMusic({
              music_name: formValues.music_name,
              music_url: uploadResult.url,
              duration: uploadResult.duration,
              status: formValues.status ?? 1,
            });
            message.success('新增成功');
          } else {
            await updateMusic(currentRecord.id, formValues.music_name);
            message.success('修改成功');
          }
          setModalVisible(false);
          setFileList([]);
          setUploadResult(null);
          actionRef.current?.reload();
          return true;
        }}
      >
        <ProFormText
          name="music_name"
          label="音乐名称"
          rules={[{ required: true }]}
        />
        <ProFormText
          name="duration"
          label="时长"
          placeholder="上传后自动填充"
          disabled
        />
        {!currentRecord && (
          <ProFormSelect
            name="status"
            label="状态"
            options={[
              { label: '启用', value: 1 },
              { label: '禁用', value: 0 },
            ]}
            rules={[{ required: true }]}
          />
        )}
        {!currentRecord && (
          <Upload
            accept=".mp3"
            maxCount={1}
            fileList={fileList}
            beforeUpload={(file) => {
              if (file.size > 30 * 1024 * 1024) {
                message.error('文件大小不能超过30MB');
                return false;
              }
              setFileList([file]);
              handleUpload(file);
              return false;
            }}
            onRemove={() => {
              setFileList([]);
              setUploadResult(null);
              formRef.current?.setFieldsValue({ duration: undefined });
            }}
          >
            <Button icon={<UploadOutlined />} loading={uploading}>
              {uploadResult ? '重新上传' : '选择音乐文件 (MP3, 最大30MB)'}
            </Button>
          </Upload>
        )}
      </ModalForm>
    </PageContainer>
  );
};

export default MusicPage;
