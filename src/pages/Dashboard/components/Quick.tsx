import type { QuickAction } from '@/types/dashboard';
import {
  DownloadOutlined,
  FolderOpenOutlined,
  SettingOutlined,
  UploadOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { ProCard, Statistic } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Col, Row } from 'antd';
import { useState } from 'react';
const Quick: React.FC = () => {
  const [quick] = useState<QuickAction[]>([
    {
      icon: <UserOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '用户管理',
      value: '添加新的教练账号',
      path: '/user',
    },
    {
      icon: <UserAddOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '标签管理',
      value: '添加新的会员信息',
      path: '/tag',
    },
    {
      icon: <UploadOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '标签管理',
      value: '提升会员等级',
      path: '/Tag',
    },
    {
      icon: (
        <FolderOpenOutlined style={{ fontSize: '40px', color: '#faad14' }} />
      ),
      title: '动作管理',
      value: '管理动作库',
      path: '/game',
    },
    {
      icon: <DownloadOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '教案管理',
      value: '导出各类运营数据',
      path: '/lesson',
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
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {quick.map((item, index) => (
          <Col span={12} key={index}>
            <ProCard
              style={{
                height: '90px',
                border: '1px solid #dfb910',
                cursor: 'pointer',
              }}
              hoverable // 可选：增加悬停效果
              onClick={() => handleCardClick(item.path)}
            >
              <Statistic
                title={item.title}
                value={item.value}
                prefix={item.icon}
                styles={{
                  content: {
                    color: '#eedfc0',
                    fontSize: '10px',
                  },
                }}
              />
            </ProCard>
          </Col>
        ))}
      </Row>
    </ProCard>
  );
};

export default Quick;
