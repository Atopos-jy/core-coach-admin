import { formatRequestData } from '@/constants/logFieldMap';
import { getDashboardStats, getTimeline } from '@/services/dashboard';
import type { DashboardStats, LogInfo } from '@/types';
import {
  CrownOutlined,
  FireOutlined,
  ThunderboltFilled,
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

  const [logList, setLogList] = useState<LogInfo[]>([]);
  const fetchLatestLogs = async () => {
    try {
      const res = await getTimeline({
        page: 1,
        page_size: 10,
      });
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

  const welcomeText = ` 欢迎回来👏${
    currentUser?.username || currentUser?.nickname
  } ！！！今天是：${formattedDate}`;
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText(''); // 重置
    if (!welcomeText) return;

    let cancelled = false;

    const tick = (index: number) => {
      if (cancelled || index >= welcomeText.length) return;
      setDisplayedText(welcomeText.slice(0, index + 1));
      setTimeout(() => tick(index + 1), 60);
    };

    tick(0);
    return () => {
      cancelled = true;
    };
  }, [welcomeText]);

  return (
    <PageContainer breadcrumbRender={() => null}>
      <div className="flex flex-col gap-4">
        <div>
          {/* [修改] 替换原有的 span */}
          <span
            style={{
              color: '#1c2529',
              fontSize: '20px',
              fontWeight: 500,
              fontFamily: "'Courier New', Courier, monospace", // 可选：加等宽字体更像打字机
              borderRight: '2px solid #333', // 光标效果
              animation: 'blink 0.75s step-end infinite', // 光标闪烁动画
              paddingRight: '2px',
            }}
          >
            {displayedText}
          </span>

          {/* [新增] 添加光标闪烁动画样式 */}
          <style>{`
            @keyframes blink {
              from, to { border-color: transparent }
              50% { border-color: #333; }
            }
          `}</style>
        </div>

        {/* 第一行卡片 */}
        <Row gutter={[16, 16]}>
          {[
            {
              title: '用户总数',
              key: 'coach_count' as const,
              icon: <UserOutlined />,
              bgIcon: <ThunderboltFilled />,
              color: '#FF7A00',
            },
            {
              title: '今日活跃用户',
              key: 'today_active' as const,
              icon: <FireOutlined />,
              bgIcon: <ThunderboltFilled />,
              color: '#FF9A2A',
            },
            {
              title: '享有会员总数',
              key: 'paid_member_count' as const,
              icon: <CrownOutlined />,
              bgIcon: <ThunderboltFilled />,
              color: '#1677FF',
            },
            {
              title: '新增用户',
              key: 'new_users_today' as const,
              icon: <UserAddOutlined />,
              bgIcon: <ThunderboltFilled />,
              color: '#52C41A',
            },
          ].map((item) => (
            <Col span={6} key={item.key}>
              <ProCard
                style={{
                  position: 'relative',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  height: '130px',
                }}
                hoverable
              >
                <div
                  style={{
                    position: 'absolute',
                    right: -20,
                    bottom: -30,
                    opacity: 0.2,
                    fontSize: 80,
                    color: item.color,
                  }}
                >
                  {item.bgIcon}
                </div>
                <div>
                  <div style={{ fontSize: 15, marginBottom: 8 }}>
                    {item.title}
                  </div>
                  <Statistic
                    value={safeStats[item.key]}
                    prefix={item.icon}
                    valueStyle={{ fontSize: 28, color: item.color }}
                  />
                </div>
              </ProCard>
            </Col>
          ))}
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
