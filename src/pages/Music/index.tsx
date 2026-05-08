import {
  batchDeleteMusic,
  createMusic,
  deleteMusic,
  getMusicList,
  updateMusic,
  updateMusicStatus,
} from '@/services/music';
import type { MusicInfo, MusicListParams } from '@/types';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import {
  Button,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Select,
  Switch,
  Tag,
} from 'antd';
import React, { useRef, useState } from 'react';

const MusicList: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MusicInfo | null>(null);
  const [form] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const handleEdit = (record: MusicInfo) => {
    setCurrentRecord(record);
    form.setFieldsValue({
      name: record.name,
      type: record.type,
      duration: record.duration,
      url: record.url,
      status: record.status,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMusic(id);
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      console.error('删除失败');
    }
  };

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要删除的音乐');
      return;
    }
    try {
      await batchDeleteMusic(selectedRowKeys as number[]);
      message.success('批量删除成功');
      setSelectedRowKeys([]);
      actionRef.current?.reload();
    } catch (error) {
      console.error('批量删除失败');
    }
  };

  const handleAdd = () => {
    setCurrentRecord(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (currentRecord) {
        await updateMusic({
          id: currentRecord.id,
          ...values,
        });
        message.success('更新成功');
      } else {
        await createMusic(values);
        message.success('创建成功');
      }
      setModalVisible(false);
      actionRef.current?.reload();
    } catch (error) {
      console.error('操作失败');
    }
  };

  const handleStatusChange = async (record: MusicInfo, checked: boolean) => {
    try {
      await updateMusicStatus({ id: record.id, status: checked ? 1 : 0 });
      message.success('状态更新成功');
      actionRef.current?.reload();
    } catch (error) {
      console.error('状态更新失败');
    }
  };

  const columns: ProColumns<MusicInfo>[] = [
    {
      title: '音乐名称',
      dataIndex: 'name',
      width: 200,
      ellipsis: true,
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '背景音乐', value: 'bgm' },
          { label: '音效', value: 'effect' },
          { label: '主题曲', value: 'theme' },
        ],
      },
      render: (_, record) => {
        const typeMap: Record<string, { label: string; color: string }> = {
          bgm: { label: '背景音乐', color: 'blue' },
          effect: { label: '音效', color: 'green' },
          theme: { label: '主题曲', color: 'purple' },
        };
        const type = typeMap[record.type] || {
          label: record.type,
          color: 'default',
        };
        return <Tag color={type.color}>{type.label}</Tag>;
      },
    },
    {
      title: '时长(秒)',
      dataIndex: 'duration',
      width: 100,
    },
    {
      title: '文件大小',
      dataIndex: 'size',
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
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      valueType: 'dateTime',
      search: false,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 编辑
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
    <PageContainer>
      <ProTable<MusicInfo>
        headerTitle="音乐列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            新增音乐
          </Button>,
          selectedRowKeys.length > 0 && (
            <Popconfirm
              key="batchDelete"
              title="确认批量删除？"
              description={`将删除 ${selectedRowKeys.length} 条音乐`}
              onConfirm={handleBatchDelete}
            >
              <Button danger>批量删除</Button>
            </Popconfirm>
          ),
        ]}
        request={async (params) => {
          const res = await getMusicList(params as MusicListParams);
          return { data: res.list, success: true, total: res.total };
        }}
        columns={columns}
      />

      <Modal
        title={currentRecord ? '编辑音乐' : '新增音乐'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="音乐名称" rules={[{ required: true }]}>
            <Input placeholder="请输入音乐名称" />
          </Form.Item>
          <Form.Item name="type" label="音乐类型" rules={[{ required: true }]}>
            <Select
              options={[
                { label: '背景音乐', value: 'bgm' },
                { label: '音效', value: 'effect' },
                { label: '主题曲', value: 'theme' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="duration"
            label="时长(秒)"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: '100%' }} placeholder="请输入时长" />
          </Form.Item>
          <Form.Item name="url" label="音乐链接" rules={[{ required: true }]}>
            <Input placeholder="请输入音乐链接" />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default MusicList;
