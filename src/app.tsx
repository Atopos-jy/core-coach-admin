import HeaderActions from '@/components/HeaderActions';
import Logo from '@/components/Logo';
import MultiTabs from '@/components/MultiTabs';
import { getCurrentUser, handleLogout, isLoggedIn } from '@/utils/auth';
import type { RunTimeLayoutConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { Breadcrumb, Dropdown } from 'antd';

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
    logo: <Logo />,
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
              padding: '24px',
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
        heightLayoutHeader: 50,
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
