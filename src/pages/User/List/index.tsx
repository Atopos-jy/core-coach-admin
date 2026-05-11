import { getLevelList } from '@/services/level';
import {
  batchUpdateCoachLevel,
  exportCoachList,
  getCoachDetail,
  getCoachList,
  updateCoachInfo,
  updateCoachLevel,
} from '@/services/user';
import type { CoachListParams, LevelInfo, UserInfo } from '@/types';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import {
  Avatar,
  Button,
  Form,
  Input,
  Modal,
  Select,
  Switch,
  Tag,
  message,
} from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';

const CoachList: React.FC = () => {
  const navigate = useNavigate();
  const actionRef = useRef<ActionType>();
  const [levelList, setLevelList] = useState<LevelInfo[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [batchModalVisible, setBatchModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<UserInfo | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [batchForm] = Form.useForm();

  const fetchLevelList = async () => {
    try {
      const res = await getLevelList();
      setLevelList(res);
    } catch (error) {
      console.error('获取等级列表失败');
    }
  };

  const handleEdit = async (record: UserInfo) => {
    setCurrentRecord(record);
    try {
      const res = await getCoachDetail(record.id);
      editForm.setFieldsValue({
        nickname: res.nickname,
        phone: res.phone,
        status: res.status === 1,
      });
      setEditModalVisible(true);
    } catch (error) {
      message.error('获取用户信息失败');
    }
  };

  const handleEditSubmit = async () => {
    try {
      const values = await editForm.validateFields();
      await updateCoachInfo({
        id: currentRecord!.id,
        ...values,
        status: values.status ? 1 : 0,
      });
      message.success('保存成功');
      setEditModalVisible(false);
      actionRef.current?.reload();
    } catch (error) {
      message.error('保存失败');
    }
  };

  const handleDelete = (record: UserInfo) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户"${record.nickname}"吗？`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          // TODO: 调用删除接口
          // await deleteUser(record.id);
          message.success('删除成功');
          actionRef.current?.reload();
        } catch (error) {
          message.error('删除失败');
        }
      },
    });
  };

  React.useEffect(() => {
    fetchLevelList();
  }, []);

  const columns: ProColumns<UserInfo>[] = [
    {
      title: '用户ID',
      dataIndex: 'id',
      width: 100,
      search: false,
    },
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
      title: '会员标签',
      dataIndex: 'tags',
      width: 200,
      search: false,
      render: (_, record) => (
        <>
          {record.tags?.map((tag, index) => {
            // 根据标签内容设置不同颜色
            const colors = ['orange', 'blue', 'purple', 'green', 'red'];
            return (
              <Tag key={index} color={colors[index % colors.length]}>
                {tag}
              </Tag>
            );
          })}
        </>
      ),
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
          onChange={async () => {
            try {
              // TODO: 调用更新状态接口
              // await updateUserStatus(record.id, checked ? 1 : 0);
              message.success('状态更新成功');
              actionRef.current?.reload();
            } catch (error) {
              message.error('状态更新失败');
            }
          }}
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
      render: (_, record) => record.createdAt || record.registerTime,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        <a key="view" onClick={() => navigate(`/user/detail/${record.id}`)}>
          <EyeOutlined /> 查看
        </a>,
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 编辑
        </a>,
        <a
          key="delete"
          onClick={() => handleDelete(record)}
          style={{ color: '#ff4d4f' }}
        >
          <DeleteOutlined /> 删除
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
        title="编辑用户"
        open={editModalVisible}
        onOk={handleEditSubmit}
        onCancel={() => setEditModalVisible(false)}
        width={600}
      >
        <Form form={editForm} layout="vertical">
          <Form.Item
            label="昵称"
            name="nickname"
            rules={[{ required: true, message: '请输入昵称' }]}
          >
            <Input placeholder="请输入昵称" />
          </Form.Item>

          <Form.Item
            label="手机号"
            name="phone"
            rules={[
              { required: true, message: '请输入手机号' },
              {
                pattern: /^1[3-9]\d{9}$/,
                message: '请输入正确的手机号',
              },
            ]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>

          <Form.Item
            label="状态"
            name="status"
            valuePropName="checked"
            extra="启用后用户可以正常登录使用"
          >
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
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
