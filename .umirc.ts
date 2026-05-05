import { defineConfig } from '@umijs/max';

export default defineConfig({
  /**
   * 环境变量配置
   * 根据不同环境加载对应的 .env 文件
   */
  define: {
    'process.env.API_BASE_URL': process.env.API_BASE_URL || '/api',
    'process.env.API_TIMEOUT': process.env.API_TIMEOUT || '10000',
    'process.env.APP_TITLE': process.env.APP_TITLE || 'React Admin',
    'process.env.MOCK': process.env.MOCK || 'false',
  },
  antd: {},
  access: {
    StrictMode: false,
  },
  model: {},
  initialState: {},
  request: {},

  /**
   * Tailwind CSS 全局样式
   */
  cssLoaderModules: {
    exportLocalsConvention: 'camelCase',
  },

  /**
   * ✅ 核心：使用 Umi 自带 Layout
   */
  layout: {
    layout: 'side',
    navTheme: 'dark',
    siderWidth: 220,
    contentWidth: 'Fluid',
    fixedHeader: false,
    fixSiderbar: true,
  },

  /**
   * ✅ 路由（菜单来源）
   */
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
      name: '控制台',
      icon: 'DashboardOutlined',
      component: './Dashboard',
    },
    {
      path: '/user',
      name: '用户管理',
      icon: 'TeamOutlined',
      routes: [
        {
          path: '/user/list',
          name: '用户列表',
          component: './User/List',
        },
        {
          path: '/user/detail/:id',
          name: '用户详情',
          component: './User/Detail',
          hideInMenu: true,
        },
      ],
    },
    {
      path: '/tag',
      name: '会员标签管理',
      icon: 'TagsOutlined',
      component: './Tag',
    },
    {
      path: '/action',
      name: '动作库管理',
      icon: 'ThunderboltOutlined',
      routes: [
        {
          path: '/action/game-property',
          name: '游戏属性管理',
          component: './Action/GameProperty',
        },
        {
          path: '/action/props',
          name: '道具管理',
          component: './Action/Props',
        },
        {
          path: '/action/game-list',
          name: '游戏列表',
          component: './Action/GameList',
        },
      ],
    },
    {
      path: '/lesson',
      name: '教案管理',
      icon: 'FileTextOutlined',
      component: './Lesson',
    },
    {
      path: '/game',
      name: '游戏管理',
      icon: 'PlayCircleOutlined',
      component: './Game',
    },
    {
      path: '/log',
      name: '操作日志',
      icon: 'FileTextOutlined',
      component: './Log',
    },
    {
      path: '/settings',
      name: '系统设置',
      icon: 'SettingOutlined',
      routes: [
        {
          path: '/settings/admin',
          name: '管理员管理',
          component: './Settings/Admin',
        },
        {
          path: '/settings/config',
          name: '通用配置',
          component: './Settings/Config',
        },
        {
          path: '/settings/security',
          name: '安全设置',
          component: './Settings/Security',
        },
      ],
    },
  ],

  npmClient: 'pnpm',
});
