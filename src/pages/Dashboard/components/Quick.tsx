import type { QuickAction } from '@/types/dashboard';
import {
  AudioOutlined,
  DashboardOutlined,
  PlaySquareOutlined,
  SettingOutlined,
  TagsOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import { ProCard, Statistic } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Col, Row } from 'antd';
import { useState } from 'react';
const Quick: React.FC = () => {
  const [quick] = useState<QuickAction[]>([
    {
      icon: <TeamOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '用户管理',
      value: '添加新的账号',
      path: '/user',
    },
    {
      icon: <UserAddOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '会员管理',
      value: '管理会员等级',
      path: '/tag',
    },
    {
      icon: <TagsOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '技能管理',
      value: '小程序技能管理',
      path: '/skill',
    },
    {
      icon: (
        <ThunderboltOutlined style={{ fontSize: '40px', color: '#faad14' }} />
      ),
      title: '动作管理',
      value: '管理动作库',
      path: '/action',
    },
    {
      icon: (
        <PlaySquareOutlined style={{ fontSize: '40px', color: '#faad14' }} />
      ),
      title: '游戏管理',
      value: '管理游戏库',
      path: '/game',
    },
    {
      icon: <AudioOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '音乐管理',
      value: '管理音乐库',
      path: '/music',
    },
    {
      icon: (
        <DashboardOutlined style={{ fontSize: '40px', color: '#faad14' }} />
      ),
      title: '操作日志',
      value: '查看操作日志',
      path: '/log',
    },
    {
      icon: <SettingOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '系统设置',
      value: '系统设置',
      path: '/settings/admin',
    },
  ]);

  const navigate = useNavigate();
  const handleCardClick = (path?: string) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <ProCard>
      <h3>快捷入口</h3>
      <Row gutter={[5, 16]} style={{ marginTop: 16 }}>
        {quick.map((item, index) => (
          <Col span={12} key={index}>
            <ProCard
              style={{
                height: '90px',
                border: '1px solid #ff7a00',
                cursor: 'pointer',
              }}
              hoverable // 可选：增加悬停效果
              onClick={() => handleCardClick(item.path)}
            >
              <Statistic
                title={item.title}
                value={item.value}
                prefix={item.icon}
                valueStyle={{ color: '#88887b', fontSize: 10 }}
              />
            </ProCard>
          </Col>
        ))}
      </Row>
    </ProCard>
  );
};

export default Quick;
