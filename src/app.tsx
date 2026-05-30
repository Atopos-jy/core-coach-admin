import HeaderActions from '@/components/HeaderActions';
import Logo from '@/components/Logo';
import type { BackendMenuItem } from '@/menuMap';
import { formatMenusForProLayout } from '@/menuMap';
import { getMenuTree } from '@/services/menu';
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

export async function getInitialState(): Promise<{
  currentUser?: any;
  menus?: BackendMenuItem[];
}> {
  const isLogin = isLoggedIn();
  const userInfo = getCurrentUser();

  // 白名单路由，不需要登录
  const whiteList = ['/login', '/forgot-password', '/403', '/404', '/500'];
  if (!isLogin && !whiteList.includes(history.location.pathname)) {
    history.push('/login');
    return { currentUser: null, menus: [] };
  }

  // 如果已登录，获取菜单树
  let menus: BackendMenuItem[] = [];
  if (isLogin) {
    try {
      const res = await getMenuTree();
      menus = res.list || [];
      console.log('菜单树数据:', menus); // 调试用
    } catch (error) {
      console.error('获取菜单树失败:', error);
    }
  }

  return {
    currentUser: userInfo || {
      username: 'Admin',
      avatar:
        'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    },
    menus,
  };
}

export const onRouteChange = ({
  location,
}: {
  location: { pathname: string };
}) => {
  const isLogin = isLoggedIn();
  const { pathname } = location;

  // 白名单路由，不需要登录
  const whiteList = ['/login', '/forgot-password', '/403', '/404', '/500'];

  if (!isLogin && !whiteList.includes(pathname)) {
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

    // 动态菜单数据 - 直接在 request 中获取
    menu: {
      request: async () => {
        try {
          const res = await getMenuTree();
          const menus = res.list || [];
          console.log('菜单树数据:', menus); // 调试用
          const formatted = formatMenusForProLayout(menus);
          console.log('格式化后的菜单:', formatted); // 调试用
          return formatted;
        } catch (error) {
          console.error('获取菜单失败:', error);
          return [];
        }
      },
    },

    childrenRender: (children: React.ReactNode) => (
      <>
        <HeaderActions />
        <div className="bg-gray-100 min-h-[calc(100vh-128px)]">{children}</div>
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
        menuItemHeight: 48,
      },
    },
  };
};
