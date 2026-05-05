import {
  createLevel,
  deleteLevel,
  getLevelList,
  updateLevel,
} from '@/services/level';
import type { LevelInfo, LevelPermissions } from '@/types';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProCard, ProTable } from '@ant-design/pro-components';
import {
  Button,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Tag,
} from 'antd';
import React, { useEffect, useRef, useState } from 'react';

const defaultPermissions: LevelPermissions = {
  dailyQA: 10,
  hasGameCreation: false,
  hasVideoAnalysis: false,
  hasLessonPlan: false,
  hasGameMusic: false,
  hasImageGeneration: false,
  accessibleLibraries: [],
  monthlyMusicLimit: 0,
  monthlyImageLimit: 0,
};

const LevelList: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [levelList, setLevelList] = useState<LevelInfo[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<LevelInfo | null>(null);
  const [form] = Form.useForm();

  const fetchLevelList = async () => {
    try {
      const res = await getLevelList();
      setLevelList(res);
    } catch (error) {
      console.error('获取等级列表失败');
    }
  };

  const handleEdit = (record: LevelInfo) => {
    setCurrentRecord(record);
    form.setFieldsValue({
      name: record.name,
      weight: record.weight,
      ...record.permissions,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteLevel(id);
      message.success('删除成功');
      fetchLevelList();
    } catch (error) {
      console.error('删除失败');
    }
  };

  const handleAdd = () => {
    setCurrentRecord(null);
    form.setFieldsValue(defaultPermissions);
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const permissions: LevelPermissions = {
        dailyQA: values.dailyQA,
        hasGameCreation: values.hasGameCreation,
        hasVideoAnalysis: values.hasVideoAnalysis,
        hasLessonPlan: values.hasLessonPlan,
        hasGameMusic: values.hasGameMusic,
        hasImageGeneration: values.hasImageGeneration,
        accessibleLibraries: values.accessibleLibraries || [],
        monthlyMusicLimit: values.monthlyMusicLimit,
        monthlyImageLimit: values.monthlyImageLimit,
      };
      if (currentRecord) {
        await updateLevel({
          id: currentRecord.id,
          name: values.name,
          weight: values.weight,
          permissions,
        });
        message.success('更新成功');
      } else {
        await createLevel({
          name: values.name,
          weight: values.weight,
          permissions,
        });
        message.success('创建成功');
      }
      setModalVisible(false);
      fetchLevelList();
    } catch (error) {
      console.error('操作失败');
    }
  };

  const handleReset = () => {
    form.setFieldsValue(defaultPermissions);
    message.info('已重置为默认权限');
  };

  useEffect(() => {
    fetchLevelList();
  }, []);

  const columns: ProColumns<LevelInfo>[] = [
    {
      title: '等级名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '排序权重',
      dataIndex: 'weight',
      width: 100,
      sorter: true,
    },
    {
      title: '权限摘要',
      dataIndex: 'permissions',
      ellipsis: true,
      render: (_, record) => {
        const perms = record.permissions;
        const tags: string[] = [];
        if (perms.dailyQA === -1) tags.push('无限问答');
        else tags.push(`问答${perms.dailyQA}次/日`);
        if (perms.hasGameCreation) tags.push('游戏创作');
        if (perms.hasVideoAnalysis) tags.push('视频分析');
        if (perms.hasLessonPlan) tags.push('教案生成');
        if (perms.hasGameMusic) tags.push('音乐生成');
        if (perms.hasImageGeneration) tags.push('生图');
        return tags.map((tag) => (
          <Tag key={tag} color="blue">
            {tag}
          </Tag>
        ));
      },
    },
    {
      title: '关联教练数',
      dataIndex: 'coachCount',
      width: 120,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      search: false,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      render: (_, record) => [
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 编辑
        </a>,
        <Popconfirm
          key="delete"
          title="确认删除？"
          description="删除后无法恢复，请确保无教练关联此等级"
          onConfirm={() => handleDelete(record.id)}
          disabled={(record.coachCount || 0) > 0}
        >
          <a
            style={{
              color: (record.coachCount || 0) > 0 ? '#d9d9d9' : undefined,
            }}
          >
            <DeleteOutlined /> 删除
          </a>
        </Popconfirm>,
      ],
    },
  ];

  const libraryOptions = [
    { label: '基础动作库', value: 'basic' },
    { label: '进阶动作库', value: 'advanced' },
    { label: '游戏模板库', value: 'game' },
    { label: '音乐素材库', value: 'music' },
    { label: '图片素材库', value: 'image' },
  ];

  return (
    <PageContainer>
      <ProTable<LevelInfo>
        headerTitle="会员等级列表"
        actionRef={actionRef}
        rowKey="id"
        search={false}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            新增等级
          </Button>,
        ]}
        dataSource={levelList}
        columns={columns}
        pagination={false}
      />

      <Modal
        title={currentRecord ? '编辑等级' : '新增等级'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="等级名称" rules={[{ required: true }]}>
            <Input placeholder="如：三级会员" />
          </Form.Item>
          <Form.Item
            name="weight"
            label="排序权重"
            rules={[{ required: true }]}
          >
            <InputNumber
              placeholder="数字越小等级越低"
              style={{ width: '100%' }}
            />
          </Form.Item>

          <ProCard title="权限配置" size="small" style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <Form.Item name="dailyQA" label="每日问答次数（-1为无限）">
                <InputNumber style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item
                name="hasGameCreation"
                label="游戏创作"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <Form.Item
                name="hasVideoAnalysis"
                label="视频分析"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <Form.Item
                name="hasLessonPlan"
                label="教案生成"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <Form.Item
                name="hasGameMusic"
                label="游戏音乐生成"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <Form.Item
                name="hasImageGeneration"
                label="生图"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <Form.Item name="accessibleLibraries" label="可访问的资料库">
                <Select mode="multiple" options={libraryOptions} />
              </Form.Item>
              <Form.Item name="monthlyMusicLimit" label="每月音乐生成次数上限">
                <InputNumber style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item name="monthlyImageLimit" label="每月生图次数上限">
                <InputNumber style={{ width: '100%' }} />
              </Form.Item>
            </Space>
          </ProCard>

          <Space>
            <Button onClick={handleReset}>重置为默认</Button>
          </Space>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default LevelList;
