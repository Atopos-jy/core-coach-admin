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
    },
    {
      path: '/user',
      name: '用户管理',
      icon: 'TeamOutlined',
      component: './User/List',
    },
    {
      path: '/user/detail/:id',
      name: '用户详情',
      component: './User/Detail',
      hideInMenu: true,
    },
    {
      path: '/tag',
      name: '会员等级管理',
      icon: 'TagsOutlined',
      component: './Tag',
    },
    {
      path: '/skill',
      name: '小程序技能管理',
      icon: 'TagsOutlined',
      component: './Skill',
    },
    {
      path: '/skill/creation-config/:id',
      name: '编辑创作技能配置',
      component: './Skill/CreationConfig',
      hideInMenu: true,
    },
    {
      path: '/skill/creation-config',
      name: '新建创作技能配置',
      component: './Skill/CreationConfig',
      hideInMenu: true,
    },
    {
      path: '/action',
      name: '动作库管理',
      icon: 'ThunderboltOutlined',
      routes: [
        {
          path: '/action',
          redirect: '/action/list',
        },
        {
          path: '/action/list',
          name: '动作列表',
          component: './Action/List',
        },
        {
          path: '/action/props',
          name: '道具管理',
          component: './Action/Props',
        },
      ],
    },
    {
      path: '/game',
      name: '游戏管理',
      icon: 'PlayCircleOutlined',
      routes: [
        {
          path: '/game',
          redirect: '/game/list',
        },
        {
          path: '/game/list',
          name: '游戏列表',
          component: './Game/List',
        },
        {
          path: '/game/property',
          name: '游戏属性',
          component: './Game/Property',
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
      path: '/music',
      name: '音乐管理',
      icon: 'AudioOutlined',
      component: './Music',
    },
    {
      path: '/log',
      name: '操作日志',
      icon: 'HistoryOutlined',
      component: './Log',
    },
    {
      path: '/settings',
      name: '系统设置',
      icon: 'SettingOutlined',
      routes: [
        {
          path: '/settings',
          redirect: '/settings/admin',
        },
        {
          path: '/settings/admin',
          name: '管理员管理',
          component: './Settings/Admin',
        },
        {
          path: '/settings/role',
          name: '角色管理',
          component: './Settings/Role',
        },
        {
          path: '/settings/menu',
          name: '菜单管理',
          component: './Settings/Menu',
        },
        {
          path: '/settings/config',
          name: '系统配置',
          component: './Settings/Config',
        },
        {
          path: '/settings/security',
          name: '安全设置',
          component: './Settings/Security',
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
  ],

  npmClient: 'pnpm',
});
