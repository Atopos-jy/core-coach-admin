import { handleLogout } from '@/utils/auth';
import {
  BellOutlined,
  CheckOutlined,
  CloseOutlined,
  CloseSquareOutlined,
  ColumnWidthOutlined,
  DeleteOutlined,
  DownOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  LockOutlined,
  QuestionCircleOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import { history, useLocation, useModel, useSelectedRoutes } from '@umijs/max';
import {
  Avatar,
  Badge,
  Breadcrumb,
  Dropdown,
  Empty,
  MenuProps,
  Spin,
  Tabs,
  Tooltip,
} from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import relativeTime from 'dayjs/plugin/relativeTime';
import React, { useEffect, useState } from 'react';

dayjs.extend(relativeTime);
dayjs.locale('zh-cn');

const HeaderActions: React.FC = () => {
  const { adminInfo } = useModel('admin');
  const {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAllRead,
    clearAll,
  } = useModel('notification');
  const selectedRoutes = useSelectedRoutes();
  const location = useLocation();
  const [fullscreen, setFullscreen] = useState(false);

  // Tabs 相关
  const {
    tabs,
    activeKey,
    setActiveKey,
    addTab,
    removeTab,
    closeOthers,
    closeAll,
  } = useModel('tabs');

  // 面包屑
  const breadcrumbItems = selectedRoutes
    .filter((r) => (r.route as any).name)
    .map((r) => ({ title: (r.route as any).name }));

  // 全屏切换
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setFullscreen(false);
      }
    }
  };

  // Tabs 逻辑
  useEffect(() => {
    const lastRoute = selectedRoutes[selectedRoutes.length - 1];
    if (lastRoute && lastRoute.route && (lastRoute.route as any).name) {
      addTab({
        key: location.pathname,
        label: (lastRoute.route as any).name,
        closable: location.pathname !== '/dashboard',
      });
    }
  }, [location.pathname, selectedRoutes, addTab]);

  useEffect(() => {
    setActiveKey(location.pathname);
  }, [location.pathname, setActiveKey]);

  const onEdit = (targetKey: any, action: 'add' | 'remove') => {
    if (action === 'remove') {
      removeTab(targetKey as string);
    }
  };

  const onChange = (key: string) => {
    setActiveKey(key);
    history.push(key);
  };

  const tabMenuItems: MenuProps['items'] = [
    {
      key: 'close',
      label: '关闭当前',
      disabled: activeKey === '/dashboard',
      icon: <CloseOutlined />,
      onClick: () => removeTab(activeKey),
    },
    {
      key: 'closeOthers',
      label: '关闭其他',
      icon: <ColumnWidthOutlined />,
      onClick: () => closeOthers(activeKey),
    },
    {
      key: 'closeAll',
      label: '关闭全部',
      icon: <CloseSquareOutlined />,
      onClick: () => closeAll(),
    },
  ];

  const tabBarExtra = (
    <Dropdown menu={{ items: tabMenuItems }} trigger={['click']}>
      <div className="flex items-center h-8 px-2 cursor-pointer border-l border-gray-200 text-gray-500">
        <DownOutlined className="text-xs" />
      </div>
    </Dropdown>
  );

  return (
    <>
      {/* 顶部栏：面包屑 + 操作按钮 + 用户信息 */}
      <div className="sticky top-0 z-100 flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200 shadow-sm">
        {/* 左侧：面包屑 */}
        <Breadcrumb items={breadcrumbItems} />

        {/* 右侧：操作区 + 头像 */}
        <div className="flex items-center">
          {/* 帮助文档 */}
          <Tooltip title="帮助文档">
            <QuestionCircleOutlined className="text-lg cursor-pointer px-3 hover:text-blue-500 transition-colors" />
          </Tooltip>

          {/* 全屏切换 */}
          <Tooltip title={fullscreen ? '退出全屏' : '全屏'}>
            <div
              onClick={toggleFullscreen}
              className="flex items-center h-full cursor-pointer px-3 hover:text-blue-500 transition-colors"
            >
              {fullscreen ? (
                <FullscreenExitOutlined className="text-lg" />
              ) : (
                <FullscreenOutlined className="text-lg" />
              )}
            </div>
          </Tooltip>

          {/* 通知 */}
          <Dropdown
            trigger={['click']}
            onOpenChange={(open) => {
              if (open) fetchNotifications();
            }}
            dropdownRender={() => (
              <div className="bg-white rounded-lg shadow-lg border border-gray-200 w-80 max-h-96 flex flex-col">
                {/* 头部 */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                  <span className="font-medium text-gray-800">
                    通知{' '}
                    {unreadCount > 0 && (
                      <Badge
                        count={unreadCount}
                        size="small"
                        className="ml-1"
                      />
                    )}
                  </span>
                  <div className="flex gap-2">
                    <Tooltip title="全部已读">
                      <CheckOutlined
                        className="text-gray-400 hover:text-blue-500 cursor-pointer text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          markAllRead();
                        }}
                      />
                    </Tooltip>
                    <Tooltip title="清空消息">
                      <DeleteOutlined
                        className="text-gray-400 hover:text-red-500 cursor-pointer text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          clearAll();
                        }}
                      />
                    </Tooltip>
                  </div>
                </div>

                {/* 列表 */}
                <div className="flex-1 overflow-y-auto">
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <Spin size="small" />
                    </div>
                  ) : notifications.length === 0 ? (
                    <Empty description="暂无通知" className="py-8" />
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`flex gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 transition-colors ${
                          !item.is_read ? 'bg-blue-50/40' : ''
                        }`}
                        onClick={() => history.push('/profile')}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          {item.type === 1 ? (
                            <SafetyOutlined
                              style={{ fontSize: 18, color: '#faad14' }}
                            />
                          ) : (
                            <LockOutlined
                              style={{ fontSize: 18, color: '#52c41a' }}
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-gray-700 line-clamp-2">
                            {item.content}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            {dayjs(item.created_at).fromNow()}
                          </div>
                        </div>
                        {!item.is_read && (
                          <div className="flex-shrink-0 mt-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                {/* 底部 */}
                {notifications.length > 0 && (
                  <div
                    className="text-center py-2 text-sm text-blue-500 hover:text-blue-600 cursor-pointer border-t border-gray-100"
                    onClick={() => history.push('/profile')}
                  >
                    查看全部
                  </div>
                )}
              </div>
            )}
          >
            <Tooltip title="通知">
              <div className="px-3 cursor-pointer hover:text-blue-500 transition-colors">
                <Badge count={unreadCount} size="small" offset={[4, -2]}>
                  <BellOutlined className="text-lg" />
                </Badge>
              </div>
            </Tooltip>
          </Dropdown>

          {/* 用户下拉菜单 */}
          <Dropdown
            menu={{
              items: [
                {
                  label: '个人中心',
                  key: 'profile',
                  onClick: () => history.push('/profile'),
                },
                { label: '退出登录', key: 'logout', onClick: handleLogout },
              ],
            }}
          >
            <div className="flex items-center gap-2 px-3 cursor-pointer hover:bg-gray-50 rounded transition-colors">
              <Avatar src={adminInfo?.avatar_url} size="small">
                {adminInfo?.user_name?.[0]?.toUpperCase() || 'U'}
              </Avatar>
              <span className="text-sm text-gray-600">
                {adminInfo?.user_name || adminInfo?.account}
              </span>
            </div>
          </Dropdown>
        </div>
      </div>

      {/* 多标签页 */}
      <div className="multi-tabs bg-white px-4 border-b border-gray-200">
        <style>{`
          .multi-tabs .ant-tabs-nav {
            margin-bottom: 0 !important;
          }
          .multi-tabs .ant-tabs-tab {
            padding: 4px 12px !important;
            height: 32px !important;
            background: #fff !important;
            border: 1px solid #d9d9d9 !important;
            border-bottom: none !important;
            margin-right: 4px !important;
            border-radius: 4px 4px 0 0 !important;
            transition: all 0.3s;
          }
          .multi-tabs .ant-tabs-tab-active {
            background: #e6f7ff !important;
            border-color: #91d5ff !important;
          }
          .multi-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
            color: #1890ff !important;
          }
          .multi-tabs .ant-tabs-tab:hover {
            border-color: #91d5ff !important;
            color: #1890ff !important;
          }
          .multi-tabs .ant-tabs-nav-wrap {
            padding-top: 4px;
          }
        `}</style>
        <Tabs
          type="editable-card"
          hideAdd
          activeKey={activeKey}
          onChange={onChange}
          onEdit={onEdit}
          tabBarExtraContent={{ right: tabBarExtra }}
          items={tabs.map((tab) => ({
            key: tab.key,
            label: <span>{tab.label}</span>,
            closable: tab.closable,
          }))}
          tabBarStyle={{ marginBottom: 0, height: 40 }}
        />
      </div>
    </>
  );
};

export default HeaderActions;
