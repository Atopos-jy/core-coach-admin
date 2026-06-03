import PermissionSkeleton from '@/components/PermissionSkeleton';
import { LOG_FIELD_LABEL_MAP } from '@/constants/logFieldMap';
import { getUserDetail } from '@/services/user';
import type { UserDetailResponse } from '@/types';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  LockOutlined,
  SafetyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { useModel, useNavigate, useParams } from '@umijs/max';
import { Avatar, Badge, Col, Row, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tagList, fetchTagList } = useModel('tag');
  const [userInfo, setUserInfo] = useState<UserDetailResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [noPermission, setNoPermission] = useState(false);

  const formatMaxDevices = (maxLoginCount?: number) => {
    if (!maxLoginCount || maxLoginCount === 0) return '不限制';
    return `${maxLoginCount}台设备`;
  };

  const fetchDetail = async () => {
    setLoading(true);
    try {
      const res = await getUserDetail(Number(id));
      setUserInfo(res);
    } catch (error: any) {
      if (error?.message === '无权限访问') {
        setNoPermission(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTagList({ current: 1, pageSize: 100 });
  }, []);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fieldLabelMap = LOG_FIELD_LABEL_MAP['用户'] || {};

  const formatFieldValue = (key: string, val: any) => {
    if (key === 'max_login_count') {
      return !val || val === 0 ? '不限制' : `${val}台`;
    }
    if (key === 'tag_id') {
      const tag = tagList.find((t) => t.id === val);
      return tag ? tag.tag_name : String(val);
    }
    return String(val);
  };

  const formatValue = (val: string | null) => {
    if (!val) return '-';
    try {
      const obj = JSON.parse(val);
      if (typeof obj === 'object' && obj !== null) {
        return Object.entries(obj)
          .map(
            ([k, v]) => `${fieldLabelMap[k] || k}: ${formatFieldValue(k, v)}`,
          )
          .join('，');
      }
    } catch {
      // 非 JSON，直接返回
    }
    return val;
  };

  const actionMap: Record<string, { label: string; color: string }> = {
    CREATE: { label: '新增', color: 'green' },
    UPDATE: { label: '修改', color: 'blue' },
    DELETE: { label: '删除', color: 'red' },
  };

  const operationLogColumns = [
    { title: '操作时间', dataIndex: 'date', width: 180 },
    { title: '操作人', dataIndex: 'operator_name', width: 120 },
    {
      title: '操作类型',
      dataIndex: 'action',
      width: 100,
      render: (action: string) => {
        if (!action) return '-';
        const info = actionMap[action];
        return info ? (
          <Tag color={info.color}>{info.label}</Tag>
        ) : (
          <Tag>{action}</Tag>
        );
      },
    },
    {
      title: '变更详情',
      render: (_: any, record: any) => (
        <span>
          {formatValue(record.old_value)} <Tag color="blue">→</Tag>{' '}
          {formatValue(record.new_value)}
        </span>
      ),
    },
  ];

  if (noPermission) {
    return (
      <PageContainer
        breadcrumb={{}}
        header={{
          title: '用户详情',
          onBack: () => navigate('/user'),
        }}
      >
        <PermissionSkeleton permission="admin:user:detail" type="descriptions">
          <div />
        </PermissionSkeleton>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      breadcrumb={{}}
      header={{
        title: '用户详情',
        onBack: () => navigate('/user'),
      }}
    >
      <ProCard loading={loading} title="个人资料">
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12} lg={10}>
            <div className="flex flex-row items-center py-6">
              <Badge
                status={userInfo?.status === 1 ? 'success' : 'default'}
                offset={[-10, 10]}
              >
                <Avatar
                  size={200}
                  src={userInfo?.avatar_url}
                  icon={!userInfo?.avatar_url && <UserOutlined />}
                  className="bg-gray-100 border-4 border-white shadow-md"
                />
              </Badge>

              <div>
                <h2 className="mt-5 ml-10 mb-3 text-2xl font-semibold text-gray-900">
                  {userInfo?.nick_name || '未设置昵称'}
                </h2>

                <div className="mb-4 ml-10">
                  <Tag
                    color={userInfo?.status === 1 ? 'success' : 'default'}
                    className="text-sm px-4 py-1 rounded"
                  >
                    {userInfo?.status === 1 ? '启用' : '禁用'}
                  </Tag>
                  {userInfo?.tag_id &&
                    (() => {
                      const tag = tagList.find((t) => t.id === userInfo.tag_id);
                      if (!tag) {
                        return (
                          <Tag
                            color="#d9d9d9"
                            style={{ color: '#999' }}
                            className="text-sm px-4 py-1 rounded"
                          >
                            已删除
                          </Tag>
                        );
                      }
                      return (
                        <Tag
                          color={tag.color}
                          style={{
                            opacity: tag.status === 0 ? 0.5 : 1,
                            filter:
                              tag.status === 0 ? 'grayscale(50%)' : 'none',
                          }}
                          className="text-sm px-4 py-1 rounded"
                        >
                          {tag.tag_name}
                        </Tag>
                      );
                    })()}
                </div>
              </div>
            </div>
          </Col>

          <Col xs={24} md={12} lg={14}>
            <div className="grid grid-cols-2 gap-x-12 gap-y-4 mt-10">
              <div className="flex items-start">
                <SafetyOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">用户账号：</div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {userInfo?.account || '-'}
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <LockOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">
                    最大手机登录限制：
                  </div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {formatMaxDevices(userInfo?.max_login_count)}
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <CalendarOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">创建时间：</div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {userInfo?.created_at || '-'}
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <ClockCircleOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">最后登录时间：</div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {userInfo?.last_login_time || '-'}
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </ProCard>

      <ProCard title="操作日志" style={{ marginTop: 16 }}>
        <Table
          dataSource={userInfo?.operation_logs || []}
          columns={operationLogColumns}
          pagination={false}
          rowKey="date"
        />
      </ProCard>
    </PageContainer>
  );
};

export default UserDetail;
