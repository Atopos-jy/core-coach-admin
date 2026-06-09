import {
  BellOutlined,
  CameraOutlined,
  EditOutlined,
  LockOutlined,
  MailOutlined,
  SafetyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import type { UploadProps } from 'antd';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Collapse,
  Divider,
  Empty,
  List,
  Row,
  Space,
  Typography,
  Upload,
} from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import relativeTime from 'dayjs/plugin/relativeTime';
import React, { useState } from 'react';
import EmailModal from './components/EmailModal';
import NicknameModal from './components/NicknameModal';
import PasswordModal from './components/PasswordModal';

dayjs.extend(relativeTime);
dayjs.locale('zh-cn');

const { Title, Text } = Typography;

// 消息类型图标映射
const notificationIconMap: Record<
  number,
  { icon: React.ReactNode; bgColor: string }
> = {
  1: {
    icon: <SafetyOutlined style={{ fontSize: 24, color: '#faad14' }} />,
    bgColor: '#fffbe6',
  },
  2: {
    icon: <LockOutlined style={{ fontSize: 24, color: '#52c41a' }} />,
    bgColor: '#f6ffed',
  },
};

// 消息类型文字映射
const notificationTypeMap: Record<number, string> = {
  1: '安全提醒',
  2: '登录异常提醒',
};

const COLLAPSE_THRESHOLD = 6;

const ProfilePage: React.FC = () => {
  const {
    adminInfo,
    updateNickname,
    updateAvatar,
    updateEmail,
    updatePassword,
  } = useModel('admin');
  const { notifications, unreadCount, markSingleRead, markAllRead, clearAll } =
    useModel('notification');

  // 弹窗状态
  const [nicknameModalVisible, setNicknameModalVisible] = useState(false);
  const [emailModalVisible, setEmailModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [showAllNotifications, setShowAllNotifications] = useState(false);

  const displayNotifications =
    notifications.length > COLLAPSE_THRESHOLD && !showAllNotifications
      ? notifications.slice(0, COLLAPSE_THRESHOLD)
      : notifications;

  const handleAvatarChange: UploadProps['beforeUpload'] = (file) => {
    const isImage = ['image/jpeg', 'image/png', 'image/webp'].includes(
      file.type,
    );
    if (!isImage) {
      return false;
    }
    updateAvatar(file);
    return false;
  };

  return (
    <PageContainer ghost>
      <Row gutter={[24, 24]}>
        {/* 左侧：个人信息 */}
        <Col xs={24} lg={10}>
          <Card
            title={
              <Space>
                <UserOutlined />
                <span>个人信息</span>
              </Space>
            }
            bordered={false}
          >
            {/* 头像区域 */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <Upload
                showUploadList={false}
                beforeUpload={handleAvatarChange}
                accept=".jpg,.jpeg,.png,.webp"
              >
                <Badge
                  count={
                    <CameraOutlined
                      style={{
                        fontSize: 16,
                        color: '#fff',
                        background: '#1890ff',
                        borderRadius: '50%',
                        padding: 8,
                        cursor: 'pointer',
                      }}
                    />
                  }
                  offset={[-10, 90]}
                >
                  <Avatar
                    size={100}
                    src={adminInfo.avatar_url}
                    icon={<UserOutlined />}
                    style={{ border: '4px solid #f0f0f0' }}
                  />
                </Badge>
              </Upload>
              {/* 昵称显示与修改图标 */}
              <div style={{ marginTop: 16, marginBottom: 4 }}>
                <Space align="center" size="small">
                  <Title level={4} style={{ margin: 0 }}>
                    {adminInfo.user_name}
                  </Title>
                  <EditOutlined
                    style={{
                      fontSize: 16,
                      cursor: 'pointer',
                      color: '#1890ff',
                      marginLeft: 8,
                    }}
                    onClick={() => setNicknameModalVisible(true)}
                  />
                </Space>
              </div>
              <Text type="secondary">
                {adminInfo.role_name || '普通管理员'}
              </Text>
            </div>

            <Divider />

            {/* 安全设置 */}
            <div>
              <Title level={5}>
                <Space>
                  <SafetyOutlined />
                  <span>安全设置</span>
                </Space>
              </Title>

              <div style={{ marginTop: 16 }}>
                <Row
                  justify="space-between"
                  align="middle"
                  style={{ marginBottom: 16 }}
                >
                  <Col>
                    <div>
                      <Text strong>邮箱</Text>
                    </div>
                    <div>
                      <Space>
                        <MailOutlined />
                        <Text type="secondary">{adminInfo.email}</Text>
                        <LockOutlined style={{ color: '#52c41a' }} />
                      </Space>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        邮箱用于重置、找回密码、安全验证及提醒
                      </Text>
                    </div>
                  </Col>
                  <Col>
                    <Button
                      type="link"
                      onClick={() => setEmailModalVisible(true)}
                    >
                      修改邮箱
                    </Button>
                  </Col>
                </Row>

                <Row justify="space-between" align="middle">
                  <Col>
                    <div>
                      <Text strong>密码</Text>
                    </div>
                    <div>
                      <Space>
                        <LockOutlined />
                        <Text type="secondary">••••••••••••••••</Text>
                      </Space>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        为了您的账号安全，建议定期修改密码
                      </Text>
                    </div>
                  </Col>
                  <Col>
                    <Button
                      type="link"
                      onClick={() => setPasswordModalVisible(true)}
                    >
                      修改密码
                    </Button>
                  </Col>
                </Row>
              </div>
            </div>
          </Card>
        </Col>

        {/* 右侧：消息通知 */}
        <Col xs={24} lg={14}>
          <Collapse
            defaultActiveKey={['notifications']}
            bordered={false}
            style={{ background: '#fff' }}
            items={[
              {
                key: 'notifications',
                label: (
                  <Space>
                    <BellOutlined />
                    <span>消息通知</span>
                    {unreadCount > 0 && <Badge count={unreadCount} />}
                  </Space>
                ),
                extra: (
                  <Space onClick={(e) => e.stopPropagation()}>
                    <Button type="link" size="small" onClick={markAllRead}>
                      全部已读
                    </Button>
                    <Button type="link" size="small" danger onClick={clearAll}>
                      清空所有消息
                    </Button>
                  </Space>
                ),
                children:
                  notifications.length === 0 ? (
                    <Empty
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      description="暂无消息"
                      style={{ padding: '60px 0' }}
                    >
                      <Text type="secondary">您当前没有任何消息通知</Text>
                    </Empty>
                  ) : (
                    <>
                      <List
                        itemLayout="horizontal"
                        dataSource={displayNotifications}
                        renderItem={(item) => (
                          <List.Item
                            style={{
                              padding: '16px',
                              background: item.is_read ? '#fff' : '#fafafa',
                              borderRadius: 8,
                              marginBottom: 12,
                              border: '1px solid #f0f0f0',
                              cursor: !item.is_read ? 'pointer' : undefined,
                            }}
                            onClick={() => {
                              if (!item.is_read) markSingleRead(item.id);
                            }}
                          >
                            <List.Item.Meta
                              avatar={
                                <div
                                  style={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '50%',
                                    background:
                                      notificationIconMap[item.type]?.bgColor ||
                                      '#f0f0f0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {notificationIconMap[item.type]?.icon || (
                                    <BellOutlined
                                      style={{ fontSize: 24, color: '#1890ff' }}
                                    />
                                  )}
                                </div>
                              }
                              title={
                                <Space>
                                  <Text strong>
                                    {notificationTypeMap[item.type] ||
                                      '未知通知'}
                                  </Text>
                                  {!item.is_read && (
                                    <Badge
                                      status="error"
                                      style={{ marginLeft: 8 }}
                                    />
                                  )}
                                </Space>
                              }
                              description={
                                <div>
                                  <Text type="secondary">{item.content}</Text>
                                </div>
                              }
                            />
                            <div style={{ textAlign: 'right' }}>
                              <Text type="secondary" style={{ fontSize: 12 }}>
                                {dayjs(item.created_at).fromNow()}
                              </Text>
                              {!item.is_read && (
                                <div style={{ marginTop: 8 }}>
                                  <Badge status="processing" />
                                </div>
                              )}
                            </div>
                          </List.Item>
                        )}
                      />
                      {notifications.length > COLLAPSE_THRESHOLD && (
                        <div style={{ textAlign: 'center', marginTop: 8 }}>
                          <Button
                            type="link"
                            onClick={() =>
                              setShowAllNotifications(!showAllNotifications)
                            }
                          >
                            {showAllNotifications
                              ? '收起'
                              : `展开全部（共 ${notifications.length} 条）`}
                          </Button>
                        </div>
                      )}
                    </>
                  ),
              },
            ]}
          />
        </Col>
      </Row>

      {/* 修改昵称弹窗 */}
      <NicknameModal
        visible={nicknameModalVisible}
        currentNickname={adminInfo.user_name}
        onCancel={() => setNicknameModalVisible(false)}
        onSuccess={(newNickname) => {
          updateNickname(newNickname);
          setNicknameModalVisible(false);
        }}
      />

      {/* 修改邮箱弹窗 */}
      <EmailModal
        visible={emailModalVisible}
        currentEmail={adminInfo.email}
        onCancel={() => setEmailModalVisible(false)}
        onSuccess={(password, newEmail, captcha) =>
          updateEmail(password, newEmail, captcha)
        }
      />

      {/* 修改密码弹窗 */}
      <PasswordModal
        visible={passwordModalVisible}
        currentEmail={adminInfo.email}
        onCancel={() => setPasswordModalVisible(false)}
        onSuccess={(code, newPassword) => {
          updatePassword(adminInfo.email, code, newPassword);
          setPasswordModalVisible(false);
        }}
      />
    </PageContainer>
  );
};

export default ProfilePage;
