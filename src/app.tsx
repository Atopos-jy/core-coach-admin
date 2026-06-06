import HeaderActions from '@/components/HeaderActions';
import Logo from '@/components/Logo';
import { usePermissionSync } from '@/hooks';
import { fetchAndCacheAuthInfo } from '@/services/login';
import type { AuthInfoResponse, AuthMenuItem } from '@/types/login';
import { isLoggedIn } from '@/utils/auth';
import { formatMenusForProLayout } from '@/utils/menu';
import { getUserInfo } from '@/utils/storage';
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

  // 监听跨标签页的权限变化
  usePermissionSync((event) => {
    if (event === 'logout') {
      // 用户在其他标签页登出，当前标签页需要重定向到登录页
      console.warn('检测到在其他标签页登出，正在重定向到登录页...');
      setTimeout(() => {
        history.push('/login');
        window.location.reload();
      }, 300);
    } else if (event === 'update') {
      // 权限更新，页面会自动读取最新权限
      console.log('检测到权限更新，页面将自动同步最新权限');
    }
  });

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
  currentUser?: AuthInfoResponse;
  menus?: AuthMenuItem[];
}> {
  // 白名单路由，不需要登录
  const whiteList = ['/login', '/forgot-password', '/403', '/404', '/500'];
  if (!isLoggedIn()) {
    if (!whiteList.includes(history.location.pathname)) {
      history.push('/login');
    }
    return { currentUser: undefined, menus: [] };
  }

  // 从接口获取最新用户信息（菜单、权限等），同时缓存到 localStorage
  try {
    const authInfo = await fetchAndCacheAuthInfo();
    return {
      currentUser: authInfo,
      menus: authInfo.menus || [],
    };
  } catch {
    // 接口失败时降级读取缓存
    const cached = getUserInfo<AuthInfoResponse>();
    return {
      currentUser: cached || undefined,
      menus: cached?.menus || [],
    };
  }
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
          const formatted = formatMenusForProLayout(authMenus);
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
        <div className="text-center py-4 text-gray-500 text-s">
          ©2026 核心力量少儿跑酷管理系统 | 一站式教练·会员·课程素材数字化管理
        </div>
      </>
    ),

    menuItemRender: (menuItemProps, defaultDom) => {
      if (menuItemProps.isUrl || !menuItemProps.children) {
        return defaultDom;
      }
      return (
        <>
          {menuItemProps.icon}
          {defaultDom}
        </>
      );
    },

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
