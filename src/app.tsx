import HeaderActions from '@/components/HeaderActions';
import Logo from '@/components/Logo';
import { getCurrentUser, isLoggedIn } from '@/utils/auth';
import type { RuntimeConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { ConfigProvider } from 'antd';
import React, { useEffect, useState } from 'react';

// 读取 CSS 变量值
const getCssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const RootContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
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

export async function getInitialState(): Promise<{ currentUser?: any }> {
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
export const layout: RuntimeConfig['layout'] = () => {
  return {
    layout: 'side',
    fixedHeader: false,
    fixSiderbar: true,
    siderWidth: 208,
    collapsedWidth: 48,
    logo: <Logo />,
    title: '',

    // 隐藏原生头部
    headerRender: false,

    childrenRender: (children: React.ReactNode) => (
      <>
        <HeaderActions />
        <div
          style={{ background: '#f5f5f5', minHeight: 'calc(100vh - 128px)' }}
        >
          {children}
        </div>
      </>
    ),

    token: {
      sider: {
        colorMenuBackground: '#141414',
        colorTextMenuTitle: '#ffffff',
        colorTextMenuSelected: '#ffffff',
        colorBgMenuItemSelected: '#FF7A00',
        colorTextMenu: '#B0B0B0',
        colorTextMenuItemHover: '#ffffff',
        colorBgMenuItemHover: 'rgba(255, 122, 0, 0.1)',
        colorMenuItemDivider: 'rgba(255, 255, 255, 0.05)',

        iconSize: 20,
        collapsedIconSize: 22,

        menuItemHeight: 48,
        textMenuItemHeight: 48,
        fontSize: 16,
        collapsedFontSize: 0,
      },
    },
  };
};
