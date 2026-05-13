import { getLevelList } from '@/services/level';
import {
  batchUpdateCoachLevel,
  exportCoachList,
  getCoachList,
  updateCoachLevel,
} from '@/services/user';
import type { CoachListParams, LevelInfo, UserInfo } from '@/types';
import { DownloadOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Avatar, Button, Form, Modal, Select, message } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';

const CoachList: React.FC = () => {
  const navigate = useNavigate();
  const actionRef = useRef<ActionType>();
  const [levelList, setLevelList] = useState<LevelInfo[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [batchModalVisible, setBatchModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<UserInfo | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [form] = Form.useForm();
  const [batchForm] = Form.useForm();

  const fetchLevelList = async () => {
    try {
      const res = await getLevelList();
      setLevelList(res);
    } catch (error) {
      console.error('获取等级列表失败');
    }
  };

  const handleEditLevel = (record: UserInfo) => {
    setCurrentRecord(record);
    form.setFieldsValue({ levelId: record.levelId });
    setModalVisible(true);
  };

  React.useEffect(() => {
    fetchLevelList();
  }, []);

  const columns: ProColumns<UserInfo>[] = [
    {
      title: '头像',
      dataIndex: 'avatar',
      width: 80,
      search: false,
      render: (_, record) => <Avatar src={record.avatar} size={40} />,
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      width: 120,
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      width: 130,
    },
    {
      title: '所属门店',
      dataIndex: 'storeName',
      width: 120,
      valueType: 'select',
      fieldProps: {
        placeholder: '请选择门店',
      },
    },
    {
      title: '会员等级',
      dataIndex: 'levelName',
      width: 120,
      valueType: 'select',
      fieldProps: {
        placeholder: '请选择等级',
        options: levelList.map((item) => ({
          label: item.name,
          value: item.name,
        })),
      },
    },
    {
      title: '注册时间',
      dataIndex: 'registerTime',
      width: 180,
      valueType: 'dateRange',
      search: {
        transform: (value) => ({ registerTimeRange: value }),
      },
    },
    {
      title: '最后登录时间',
      dataIndex: 'lastLoginTime',
      width: 180,
      search: false,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        <a key="view" onClick={() => navigate(`/user/detail/${record.id}`)}>
          <EyeOutlined /> 详情
        </a>,
        <a key="edit" onClick={() => handleEditLevel(record)}>
          <EditOutlined /> 修改等级
        </a>,
      ],
    },
  ];

  const handleUpdateLevel = async () => {
    try {
      const values = await form.validateFields();
      await updateCoachLevel({
        id: currentRecord!.id,
        levelId: values.levelId,
      });
      message.success('修改成功');
      setModalVisible(false);
      actionRef.current?.reload();
    } catch (error) {
      console.error('修改失败');
    }
  };

  const handleBatchUpdateLevel = async () => {
    try {
      const values = await batchForm.validateFields();
      await batchUpdateCoachLevel({
        ids: selectedRowKeys as number[],
        levelId: values.levelId,
      });
      message.success('批量修改成功');
      setBatchModalVisible(false);
      setSelectedRowKeys([]);
      actionRef.current?.reload();
    } catch (error) {
      console.error('批量修改失败');
    }
  };

  const handleExport = async () => {
    try {
      const params: CoachListParams = {};
      const res = await exportCoachList(params);
      const blob = new Blob([res as any], { type: 'application/vnd.ms-excel' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `教练列表_${dayjs().format('YYYYMMDD')}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error) {
      console.error('导出失败');
    }
  };

  return (
    <PageContainer>
      <ProTable<UserInfo>
        headerTitle="教练列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="batch"
            type="primary"
            disabled={selectedRowKeys.length === 0}
            onClick={() => setBatchModalVisible(true)}
          >
            批量修改等级
          </Button>,
          <Button
            key="export"
            icon={<DownloadOutlined />}
            onClick={handleExport}
          >
            导出Excel
          </Button>,
        ]}
        request={async (params) => {
          const res = await getCoachList(params as CoachListParams);
          return { data: res.list, success: true, total: res.total };
        }}
        columns={columns}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
      />

      <Modal
        title="修改会员等级"
        open={modalVisible}
        onOk={handleUpdateLevel}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form}>
          <Form.Item
            name="levelId"
            label="会员等级"
            rules={[{ required: true }]}
          >
            <Select
              options={levelList.map((item) => ({
                label: item.name,
                value: item.id,
              }))}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="批量修改会员等级"
        open={batchModalVisible}
        onOk={handleBatchUpdateLevel}
        onCancel={() => setBatchModalVisible(false)}
      >
        <p>已选择 {selectedRowKeys.length} 位教练</p>
        <Form form={batchForm}>
          <Form.Item
            name="levelId"
            label="目标等级"
            rules={[{ required: true }]}
          >
            <Select
              options={levelList.map((item) => ({
                label: item.name,
                value: item.id,
              }))}
            />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default CoachList;
