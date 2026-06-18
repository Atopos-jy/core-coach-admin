import { defineConfig } from '@umijs/max';

export default defineConfig({
  /**
   * 环境变量配置
   * 根据不同环境加载对应的 .env 文件
   */
  define: {
    'process.env.API_BASE_URL': process.env.API_BASE_URL || '',
    'process.env.API_PREFIX': process.env.API_PREFIX || '/api/v1',
    'process.env.API_TIMEOUT': process.env.API_TIMEOUT || '10000',
    'process.env.APP_TITLE': process.env.APP_TITLE || 'React Admin',
    'process.env.MOCK': process.env.MOCK || 'false',
  },
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},

  cssLoaderModules: {
    exportLocalsConvention: 'camelCase',
  },

  layout: {},
  routes: [
    {
      path: '/login',
      component: './Login',
      layout: false,
    },
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/dashboard',
      name: '数据看板',
      icon: 'DashboardOutlined',
      component: './Dashboard',
      access: 'hasAccessMenu',
    },
    {
      path: '/user',
      name: '用户管理',
      icon: 'TeamOutlined',
      component: './User/List',
      access: 'hasAccessMenu',
    },
    {
      path: '/user/detail/:id',
      name: '用户详情',
      component: './User/Detail',
      hideInMenu: true,
      access: 'hasAccessMenu',
    },
    {
      path: '/tag',
      name: '会员等级管理',
      icon: 'TagsOutlined',
      component: './Tag',
      access: 'hasAccessMenu',
    },
    {
      path: '/skill',
      name: '小程序技能管理',
      icon: 'BuildOutlined',
      component: './Skill',
      access: 'hasAccessMenu',
    },
    {
      path: '/action',
      name: '动作库管理',
      icon: 'ThunderboltOutlined',
      component: './Action',
      access: 'hasAccessMenu',
    },
    {
      path: '/game',
      name: '游戏管理',
      icon: 'PlayCircleOutlined',
      access: 'hasAccessMenu',
      routes: [
        {
          path: '/game',
          redirect: '/game/list',
        },
        {
          path: '/game/list',
          name: '游戏列表',
          component: './Game/List',
          access: 'hasAccessMenu',
        },
        {
          path: '/game/admin',
          name: '管理员收藏',
          component: './Game/Admin',
          access: 'hasAccessMenu',
        },
        {
          path: '/game/property',
          name: '游戏类型',
          component: './Game/Property',
          access: 'hasAccessMenu',
        },
      ],
    },
    {
      path: '/game/detail/:id',
      name: '游戏详情',
      component: './Game/Detail',
      hideInMenu: true,
      access: 'hasAccessMenu',
    },
    {
      path: '/music',
      name: '音乐管理',
      icon: 'AudioOutlined',
      component: './Music',
      access: 'hasAccessMenu',
    },
    {
      path: '/log',
      name: '操作日志',
      icon: 'HistoryOutlined',
      component: './Log',
      access: 'hasAccessMenu',
    },
    {
      path: '/settings',
      name: '系统设置',
      icon: 'SettingOutlined',
      access: 'hasAccessMenu',
      routes: [
        {
          path: '/settings',
          redirect: '/settings/admin',
        },
        {
          path: '/settings/admin',
          name: '管理员管理',
          component: './Settings/Admin',
          access: 'hasAccessMenu',
        },
        {
          path: '/settings/role',
          name: '角色管理',
          component: './Settings/Role',
          access: 'hasAccessMenu',
        },
        {
          path: '/settings/menu',
          name: '菜单管理',
          component: './Settings/Menu',
          access: 'hasAccessMenu',
        },
        {
          path: '/settings/api-permission',
          name: 'API权限管理',
          component: './Settings/ApiPermission',
          access: 'hasAccessMenu',
        },
      ],
    },
    {
      path: '/profile',
      name: '个人中心',
      hideInMenu: true,
      component: './Profile',
    },
    {
      path: '/access',
      name: '权限演示',
      hideInMenu: true,
      component: './Access',
    },
    {
      path: '/403',
      component: './Exception/403',
      layout: false,
    },
    {
      path: '/500',
      component: './Exception/500',
      layout: false,
    },
    {
      path: '*',
      component: './Exception/404',
      layout: false,
    },
  ],
  proxy: {
    '/api': {
      target: 'http://192.168.10.7:85',
      changeOrigin: true,
      timeout: 30000,
    },
  },

  npmClient: 'pnpm',
});
