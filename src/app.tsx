import themeLogo from '@/assets/images/theme.png';
import HeaderActions from '@/components/HeaderActions';
import MultiTabs from '@/components/MultiTabs';
import { getCurrentUser, handleLogout, isLoggedIn } from '@/utils/auth';
import type { RunTimeLayoutConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { Breadcrumb, ConfigProvider, Dropdown } from 'antd';
import React, { useEffect, useState } from 'react';

// 读取 CSS 变量值
const getCssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// 用 rootContainer 在最外层包裹 ConfigProvider，让 antd 组件读取 CSS 变量主题色
const RootContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // 初始值直接从 CSS 变量读，不写死
  const [primaryColor, setPrimaryColor] = useState(
    () => getCssVar('--primary-color') || '#ff7a00',
  );

  useEffect(() => {
    const color = getCssVar('--primary-color');
    if (color) setPrimaryColor(color);
  }, []);

  return (
    <ConfigProvider theme={{ token: { colorPrimary: primaryColor } }}>
      {children}
    </ConfigProvider>
  );
};

export function rootContainer(container: React.ReactNode) {
  return <RootContainer>{container}</RootContainer>;
}

export async function getInitialState(): Promise<{
  currentUser?: any;
}> {
  const isLogin = isLoggedIn();
  const userInfo = getCurrentUser();

  if (!isLogin && history.location.pathname !== '/login') {
    history.push('/login');
  }

  return {
    currentUser: userInfo || {
      username: 'Admin',
      avatar:
        'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    },
  };
}

export const onRouteChange = ({
  location,
}: {
  location: { pathname: string };
}) => {
  const isLogin = isLoggedIn();
  const { pathname } = location;

  if (!isLogin && pathname !== '/login') {
    history.push('/login');
  } else if (isLogin && pathname === '/login') {
    history.push('/dashboard');
  }
};

// 运行时 Layout 配置
export const layout: RunTimeLayoutConfig = ({ initialState }) => {
  return {
    layout: 'mix',
    fixedHeader: true,
    fixSiderbar: true,
    logo: (
      <img src={themeLogo} alt="logo" style={{ height: 64, width: 'auto' }} />
    ),
    title: '',
    headerContentRender: () => (
      <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <Breadcrumb style={{ marginLeft: 16 }} />
      </div>
    ),
    actionsRender: () => [<HeaderActions key="header-actions" />],
    avatarProps: {
      src: initialState?.currentUser?.avatar,
      title:
        initialState?.currentUser?.username ||
        initialState?.currentUser?.nickname,
      render: (_, dom) => {
        return (
          <Dropdown
            menu={{
              items: [
                {
                  label: '个人中心',
                  key: 'profile',
                  onClick: () => history.push('/profile'),
                },
                {
                  label: '设置',
                  key: 'settings',
                },
                {
                  label: '退出登录',
                  key: 'logout',
                  onClick: handleLogout,
                },
              ],
            }}
          >
            <div
              style={{
                cursor: 'pointer',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {dom}
            </div>
          </Dropdown>
        );
      },
    },
    childrenRender: (children) => {
      return (
        <>
          <MultiTabs />
          <div
            style={{
              background: '#f5f5f5',
              minHeight: 'calc(100vh - 100px)',
            }}
          >
            {children}
          </div>
        </>
      );
    },
    token: {
      header: {
        colorBgHeader: '#ffffff',
        colorHeaderTitle: '#000000',
        colorTextMenu: '#595959',
        colorTextMenuSelected: '#1890ff',
        heightLayoutHeader: 64,
      },
      sider: {
        colorMenuBackground: '#141414',
        colorTextMenuTitle: '#ffffff',
        colorTextMenuSelected: '#ffffff',
        colorBgMenuItemSelected: '#FF7A00',
        colorTextMenu: '#B0B0B0',
        colorTextMenuItemHover: '#ffffff',
        colorBgMenuItemHover: 'rgba(255, 122, 0, 0.1)',
        colorMenuItemDivider: 'rgba(255, 255, 255, 0.05)',
      },
    },
  };
};
