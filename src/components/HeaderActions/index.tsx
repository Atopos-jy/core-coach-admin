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
import { Avatar, Breadcrumb, Dropdown, MenuProps, Tabs, Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';

const HeaderActions: React.FC = () => {
  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;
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
      <div
        style={{
          padding: '0 8px',
          height: 32,
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
          borderLeft: '1px solid #f0f0f0',
          color: '#595959',
        }}
      >
        <DownOutlined style={{ fontSize: 12 }} />
      </div>
    </Dropdown>
  );

  return (
    <>
      {/* 顶部栏：面包屑 + 操作按钮 + 用户信息 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: '0 24px',
        }}
      >
        {/* 左侧：面包屑 */}
        <Breadcrumb items={breadcrumbItems} />

        {/* 右侧：操作区 + 头像 */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {/* 帮助文档 */}
          <Tooltip title="帮助文档">
            <QuestionCircleOutlined
              style={{ fontSize: 18, cursor: 'pointer', padding: '0 12px' }}
            />
          </Tooltip>

          {/* 全屏切换 */}
          <Tooltip title={fullscreen ? '退出全屏' : '全屏'}>
            <div
              onClick={toggleFullscreen}
              style={{
                display: 'flex',
                alignItems: 'center',
                height: '100%',
                cursor: 'pointer',
                padding: '0 12px',
              }}
            >
              {fullscreen ? (
                <FullscreenExitOutlined style={{ fontSize: 18 }} />
              ) : (
                <FullscreenOutlined style={{ fontSize: 18 }} />
              )}
            </div>
          </Tooltip>

          {/* 通知 */}
          <Tooltip title="通知">
            <div style={{ padding: '0 12px', cursor: 'pointer' }}>
              <BellOutlined style={{ fontSize: 18 }} />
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
                { label: '设置', key: 'settings' },
                { label: '退出登录', key: 'logout', onClick: handleLogout },
              ],
            }}
          >
            <div
              style={{
                cursor: 'pointer',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Avatar src={currentUser?.avatar} size="small">
                {currentUser?.username?.[0]?.toUpperCase() || 'U'}
              </Avatar>
              <span style={{ color: '#595959', fontSize: 14 }}>
                {currentUser?.username || currentUser?.nickname}
              </span>
            </div>
          </Dropdown>
        </div>
      </div>

      {/* 多标签页 */}
      <div
        className="multi-tabs"
        style={{
          background: '#fff',
          padding: '2px 16px 0',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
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
