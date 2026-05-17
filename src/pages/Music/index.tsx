import { PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProFormText,
  ProTable,
} from '@ant-design/pro-components';
import { Button, Popconfirm, Switch, Tag, message } from 'antd';
import React, { useRef, useState } from 'react';

interface MusicItem {
  id: number;
  name: string;
  artist: string;
  duration: string;
  category: string;
  status: number;
  createTime: string;
}

const MusicPage: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MusicItem | null>(null);

  const handleDelete = async (id: number) => {
    console.log('删除音乐:', id);
    // await deleteMusic(id);
    message.success(`删除音乐 ID: ${id} 成功`);
    actionRef.current?.reload();
  };

  const handleStatusChange = async (record: MusicItem, checked: boolean) => {
    console.log('更新状态:', record.id, checked);
    // await updateMusicStatus({ id: record.id, status: checked ? 1 : 0 });
    message.success(`${record.name} 状态更新为${checked ? '启用' : '禁用'}`);
    actionRef.current?.reload();
  };

  const columns: ProColumns<MusicItem>[] = [
    {
      title: '音乐名称',
      dataIndex: 'name',
      width: 180,
    },
    {
      title: '艺术家',
      dataIndex: 'artist',
      width: 140,
    },
    {
      title: '分类',
      dataIndex: 'category',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '热身', value: '热身' },
          { label: '训练', value: '训练' },
          { label: '放松', value: '放松' },
        ],
      },
      render: (_, record) => <Tag color="blue">{record.category}</Tag>,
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
      search: false,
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
      search: false,
      valueType: 'dateTime',
    },
    {
      title: '操作',
      valueType: 'option',
      width: 160,
      fixed: 'right',
      render: (_, record) => [
        <a
          key="edit"
          onClick={() => {
            setCurrentRecord(record);
            setModalVisible(true);
          }}
        >
          修改
        </a>,
        <Popconfirm
          key="delete"
          title="确认删除该音乐？"
          onConfirm={() => handleDelete(record.id)}
        >
          <a style={{ color: '#ff4d4f' }}>删除</a>
        </Popconfirm>,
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
          </Button>,
        ]}
        request={async () => {
          // const res = await getMusicList(params);
          // return { data: res.list, success: true, total: res.total };
          return { data: [], success: true, total: 0 };
        }}
        columns={columns}
      />

      <ModalForm
        title={currentRecord ? '编辑音乐' : '新增音乐'}
        open={modalVisible}
        onOpenChange={(open) => {
          setModalVisible(open);
          if (!open) setCurrentRecord(null);
        }}
        initialValues={currentRecord ?? {}}
        onFinish={async (formValues) => {
          console.log('提交表单:', formValues);
          // await (currentRecord ? updateMusic({ ...formValues, id: currentRecord.id }) : addMusic(formValues));
          message.success(currentRecord ? '修改成功' : '新增成功');
          setModalVisible(false);
          actionRef.current?.reload();
          return true;
        }}
      >
        <ProFormText
          name="name"
          label="音乐名称"
          rules={[{ required: true }]}
        />
        <ProFormText
          name="artist"
          label="艺术家"
          rules={[{ required: true }]}
        />
        <ProFormText name="duration" label="时长" placeholder="如：3:45" />
        <ProFormText name="category" label="分类" />
      </ModalForm>
    </PageContainer>
  );
};

export default MusicPage;
