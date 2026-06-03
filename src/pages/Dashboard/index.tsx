import { formatRequestData } from '@/constants/logFieldMap';
import { getDashboardStats } from '@/services/dashboard';
import { getLogList } from '@/services/log';
import type { DashboardStats, LogInfo } from '@/types';
import {
  CrownOutlined,
  ThunderboltOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { useAccess, useModel, useNavigate } from '@umijs/max';
import {
  Avatar,
  Button,
  Col,
  Row,
  Skeleton,
  Statistic,
  Tag,
  Timeline,
} from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import relativeTime from 'dayjs/plugin/relativeTime';
import React, { useEffect, useState } from 'react';
import Quick from './components/Quick';

dayjs.extend(relativeTime);
dayjs.locale('zh-cn');
//导入图表
import bgIcon1 from './icons/icon-1.svg';
import bgIcon2 from './icons/icon-2.svg';
import bgIcon3 from './icons/icon-3.svg';
import bgIcon4 from './icons/icon-4.svg';
const Dashboard: React.FC = () => {
  //获取数据
  const [safeStats, setSafeStats] = useState<DashboardStats>({
    coach_count: 0,
    today_active: 0,
    paid_member_count: 0,
    new_users_today: 0,
  });

  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;
  const access = useAccess();

  const fetchDashboardStats = async () => {
    try {
      const res = await getDashboardStats();
      setSafeStats(res);
    } catch (error) {
      console.log('获取数据失败', error);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  // ✅ 获取最新动态（操作日志）- 需要 timeline 权限
  const [logList, setLogList] = useState<LogInfo[]>([]);
  const fetchLatestLogs = async () => {
    try {
      const res = await getLogList({ page: 1, page_size: 10 });
      setLogList(res.list || []);
    } catch {
      // 无权限时静默处理
    }
  };

  useEffect(() => {
    if (access.hasPermission('admin:dashboard:timeline')) {
      fetchLatestLogs();
    }
  }, []);
  const navigate = useNavigate();
  // 获取现在的时间
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const formattedDate = now.toLocaleDateString('zh-CN', options);
  return (
    <PageContainer breadcrumbRender={() => null}>
      <div className="flex flex-col gap-4">
        <ProCard
          style={{
            position: 'relative',
            backgroundImage: `url(${bgIcon1})`,
            backgroundRepeat: 'no-repeat',
            borderRadius: '8px',
            backgroundPosition: 'right -20px bottom -20px',
            backgroundSize: '50px 80px',
            backgroundColor: 'rgb(230, 247, 255)',
          }}
        >
          <div>
            <span>
              欢迎回来 {currentUser?.username || currentUser?.nickname}
              ！！！今天是：{formattedDate}
            </span>
          </div>
        </ProCard>

        {/* 第一行卡片 */}
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon1})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #5fbaeb',
              }}
              hoverable
            >
              <Statistic
                title="教练总数"
                value={safeStats.coach_count}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#5fbaeb' }}
              />
            </ProCard>
          </Col>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon2})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #66f16f',
              }}
              hoverable
            >
              <Statistic
                title="今日活跃教练"
                value={safeStats.today_active}
                prefix={<ThunderboltOutlined />}
                valueStyle={{ color: '#66f16f' }}
              />
            </ProCard>
          </Col>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon3})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #d37a70',
              }}
              hoverable
            >
              <Statistic
                title="享有会员总数"
                value={safeStats.paid_member_count}
                prefix={<CrownOutlined />}
                valueStyle={{ color: '#d37a70' }}
              />
            </ProCard>
          </Col>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon4})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #e9be69',
              }}
              hoverable
            >
              <Statistic
                title="新增用户"
                value={safeStats.new_users_today}
                prefix={<UserAddOutlined />}
                valueStyle={{ color: '#e9be69' }}
              />
            </ProCard>
          </Col>
        </Row>

        {/* 第二行：左侧小卡片 + 右侧时间线 */}
        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col span={12}>
            <Quick />
          </Col>
          <Col span={12}>
            <ProCard
              title={
                <div className="flex items-center justify-between w-full">
                  <span>最新动态</span>
                  {access.hasPermission('admin:dashboard:timeline') && (
                    <Button
                      type="link"
                      size="small"
                      onClick={() => navigate('/Log')}
                    >
                      查看更多 →
                    </Button>
                  )}
                </div>
              }
            >
              {access.hasPermission('admin:dashboard:timeline') ? (
                <Timeline
                  items={logList.map((item) => ({
                    children: (
                      <div className="flex items-start gap-3">
                        <Avatar
                          size={32}
                          src={item.operator_avatar}
                          icon={<UserOutlined />}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-gray-800 font-medium">
                              {item.operator_name}
                            </span>
                            <Tag
                              color={
                                item.action === '新增'
                                  ? 'green'
                                  : item.action === '修改'
                                  ? 'blue'
                                  : 'red'
                              }
                            >
                              {item.action}
                            </Tag>
                            <span className="text-gray-400 text-xs">
                              {dayjs(item.created_at).fromNow()}
                            </span>
                          </div>
                          <div className="text-gray-500 text-xs truncate">
                            {formatRequestData(
                              item.request_data,
                              item.resource_type,
                            )}
                          </div>
                        </div>
                      </div>
                    ),
                  }))}
                />
              ) : (
                <Timeline
                  items={Array.from({ length: 5 }).map(() => ({
                    children: (
                      <div className="flex items-start gap-3">
                        <Skeleton.Avatar active size={32} />
                        <div className="flex-1 min-w-0">
                          <Skeleton
                            active
                            paragraph={{ rows: 1 }}
                            title={false}
                          />
                        </div>
                      </div>
                    ),
                  }))}
                />
              )}
            </ProCard>
          </Col>
        </Row>
      </div>
    </PageContainer>
  );
};

export default Dashboard;
