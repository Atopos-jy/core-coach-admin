import {
  BellOutlined,
  CloseOutlined,
  CloseSquareOutlined,
  ColumnWidthOutlined,
  DownOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { history, useLocation, useModel, useSelectedRoutes } from '@umijs/max';
import {
  Avatar,
  Badge,
  Breadcrumb,
  Dropdown,
  MenuProps,
  Tabs,
  Tooltip,
} from 'antd';
import React, { useEffect, useState } from 'react';

const HeaderActions: React.FC = () => {
  const { adminInfo } = useModel('admin');
  const { unreadCount } = useModel('notification');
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

  // 用户下拉菜单
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    history.push('/login');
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
          <Tooltip title="通知">
            <div
              className="px-3 cursor-pointer hover:text-blue-500 transition-colors"
              onClick={() => history.push('/profile')}
            >
              <Badge count={unreadCount} size="small" offset={[4, -2]}>
                <BellOutlined className="text-lg" />
              </Badge>
            </div>
          </Tooltip>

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
              <Avatar src={adminInfo?.avatar} size="small">
                {adminInfo?.username?.[0]?.toUpperCase() || 'U'}
              </Avatar>
              <span className="text-sm text-gray-600">
                {adminInfo?.nickname || adminInfo?.username}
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
