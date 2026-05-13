// 运行时配置
import Logo from '@/components/Logo';
import { history } from '@umijs/max';

export async function getInitialState(): Promise<{ name: string }> {
  const token = localStorage.getItem('token');
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

  if (!token && history.location.pathname !== '/login') {
    history.push('/login');
  }

  return { name: userInfo?.username || '@umijs/max' };
}

export const onRouteChange = () => {
  const token = localStorage.getItem('token');
  const pathname = history.location.pathname;

  if (!token && pathname !== '/login') {
    history.push('/login');
  } else if (token && pathname === '/login') {
    history.push('/dashboard');
  }
};

// 运行时 Layout 配置
export const layout = () => {
  return {
    logo: <Logo />,
    title: '',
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
      },
    },
  };
};
