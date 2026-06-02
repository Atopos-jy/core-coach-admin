import HeaderActions from '@/components/HeaderActions';
import Logo from '@/components/Logo';
import type { ProLayoutMenuItem } from '@/menuMap';
import { getIconComponent } from '@/menuMap';
import type { AuthMenuItem } from '@/types/login';
import { getCurrentUser, isLoggedIn } from '@/utils/auth';
import { getUserInfo } from '@/utils/storage';
import type { RuntimeConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { ConfigProvider } from 'antd';
import React, { useEffect, useState } from 'react';

/** 将登录接口返回的 AuthMenuItem 转换为 ProLayout 菜单格式 */
const formatAuthMenusForProLayout = (
  menus: AuthMenuItem[],
): ProLayoutMenuItem[] => {
  if (!menus || !Array.isArray(menus)) return [];

  return menus
    .sort((a, b) => a.sort - b.sort)
    .map((menu) => {
      const item: ProLayoutMenuItem = {
        path: menu.route_path,
        name: menu.name,
        icon: getIconComponent(menu.icon),
      };

      if (menu.children && menu.children.length > 0) {
        item.children = formatAuthMenusForProLayout(menu.children);
      }

      return item;
    });
};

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
  menus?: AuthMenuItem[];
}> {
  const isLogin = isLoggedIn();
  const userInfo = getCurrentUser();

  // 白名单路由，不需要登录
  const whiteList = ['/login', '/forgot-password', '/403', '/404', '/500'];
  if (!isLogin && !whiteList.includes(history.location.pathname)) {
    history.push('/login');
    return { currentUser: null, menus: [] };
  }

  // 如果已登录，从 userInfo 中获取菜单
  let menus: AuthMenuItem[] = [];
  if (isLogin) {
    const info = getUserInfo<{ menus?: AuthMenuItem[] }>();
    menus = info?.menus || [];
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

    // 动态菜单数据 - 使用登录接口返回的当前用户角色菜单
    menu: {
      request: async () => {
        try {
          const userInfo = getUserInfo<{ menus?: AuthMenuItem[] }>();
          const authMenus = userInfo?.menus || [];
          const formatted = formatAuthMenusForProLayout(authMenus);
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
