function findMenuById(menus: any[], id: number): any {
  for (const menu of menus) {
    if (menu.id === id) return menu;
    if (menu.children) {
      const found = findMenuById(menu.children, id);
      if (found) return found;
    }
  }
  return null;
}

function removeMenuById(menus: any[], id: number): boolean {
  for (let i = 0; i < menus.length; i++) {
    if (menus[i].id === id) {
      menus.splice(i, 1);
      return true;
    }
    if (menus[i].children) {
      if (removeMenuById(menus[i].children, id)) return true;
    }
  }
  return false;
}

const mockMenus: any[] = [
  {
    id: 1,
    name: '数据看板',
    type: 'menu',
    sort: 1,
    status: 1,
    icon: 'DashboardOutlined',
    path: '/dashboard',
    componentPath: './Dashboard',
    permission: 'dashboard:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 2,
    name: '用户管理',
    type: 'menu',
    sort: 2,
    status: 1,
    icon: 'TeamOutlined',
    path: '/user',
    componentPath: './User/List',
    permission: 'user:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 3,
    name: '会员等级管理',
    type: 'menu',
    sort: 3,
    status: 1,
    icon: 'TagsOutlined',
    path: '/tag',
    componentPath: './Tag',
    permission: 'tag:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 4,
    name: '小程序技能管理',
    type: 'menu',
    sort: 4,
    status: 1,
    icon: 'TagsOutlined',
    path: '/skill',
    componentPath: './Skill',
    permission: 'skill:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 5,
    name: '动作库管理',
    type: 'directory',
    sort: 5,
    status: 1,
    icon: 'ThunderboltOutlined',
    path: '/action',
    permission: 'action:view',
    createTime: '2024-01-01 00:00:00',
    children: [
      {
        id: 51,
        name: '动作列表',
        type: 'menu',
        parentId: 5,
        sort: 1,
        status: 1,
        path: '/action/list',
        componentPath: './Action/List',
        permission: 'action:list:view',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 52,
        name: '道具管理',
        type: 'menu',
        parentId: 5,
        sort: 2,
        status: 1,
        path: '/action/props',
        componentPath: './Action/Props',
        permission: 'action:props:view',
        createTime: '2024-01-01 00:00:00',
      },
    ],
  },
  {
    id: 6,
    name: '游戏管理',
    type: 'directory',
    sort: 6,
    status: 1,
    icon: 'PlayCircleOutlined',
    path: '/game',
    permission: 'game:view',
    createTime: '2024-01-01 00:00:00',
    children: [
      {
        id: 61,
        name: '游戏列表',
        type: 'menu',
        parentId: 6,
        sort: 1,
        status: 1,
        path: '/game/list',
        componentPath: './Game/List',
        permission: 'game:list:view',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 62,
        name: '游戏类型',
        type: 'menu',
        parentId: 6,
        sort: 2,
        status: 1,
        path: '/game/property',
        componentPath: './Game/Property',
        permission: 'game:property:view',
        createTime: '2024-01-01 00:00:00',
      },
    ],
  },
  {
    id: 7,
    name: '教案管理',
    type: 'menu',
    sort: 7,
    status: 1,
    icon: 'FileTextOutlined',
    path: '/lesson',
    componentPath: './Lesson',
    permission: 'lesson:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 8,
    name: '音乐管理',
    type: 'menu',
    sort: 8,
    status: 1,
    icon: 'AudioOutlined',
    path: '/music',
    componentPath: './Music',
    permission: 'music:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 9,
    name: '操作日志',
    type: 'menu',
    sort: 9,
    status: 1,
    icon: 'HistoryOutlined',
    path: '/log',
    componentPath: './Log',
    permission: 'log:view',
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 10,
    name: '系统设置',
    type: 'directory',
    sort: 10,
    status: 1,
    icon: 'SettingOutlined',
    path: '/settings',
    permission: 'settings:view',
    createTime: '2024-01-01 00:00:00',
    children: [
      {
        id: 101,
        name: '管理员管理',
        type: 'menu',
        parentId: 10,
        sort: 1,
        status: 1,
        path: '/settings/admin',
        componentPath: './Settings/Admin',
        permission: 'settings:admin:view',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 102,
        name: '角色管理',
        type: 'menu',
        parentId: 10,
        sort: 2,
        status: 1,
        path: '/settings/role',
        componentPath: './Settings/Role',
        permission: 'settings:role:view',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 103,
        name: '菜单管理',
        type: 'menu',
        parentId: 10,
        sort: 3,
        status: 1,
        path: '/settings/menu',
        componentPath: './Settings/Menu',
        permission: 'settings:menu:view',
        createTime: '2024-01-01 00:00:00',
      },
    ],
  },
];

export default {
  'GET /api/menu/list': (req: any, res: any) => {
    const { name, status } = req.query;

    let filtered = [...mockMenus];

    if (name) {
      const filterByName = (menus: any[]) => {
        return menus.filter((menu) => {
          const matchName = menu.name.includes(name);
          if (menu.children) {
            menu.children = filterByName(menu.children);
          }
          return matchName || (menu.children && menu.children.length > 0);
        });
      };
      filtered = filterByName(filtered);
    }
    if (status !== undefined && status !== '') {
      const filterByStatus = (menus: any[]) => {
        return menus.filter((menu) => {
          const matchStatus = menu.status === Number(status);
          if (menu.children) {
            menu.children = filterByStatus(menu.children);
          }
          return matchStatus || (menu.children && menu.children.length > 0);
        });
      };
      filtered = filterByStatus(filtered);
    }

    res.json({
      code: 200,
      data: filtered,
      message: '获取成功',
      success: true,
    });
  },

  'POST /api/menu/create': (req: any, res: any) => {
    const newMenu = {
      id: Date.now(),
      ...req.body,
      createTime: new Date().toLocaleString('zh-CN'),
    };

    if (req.body.parentId) {
      const parent = findMenuById(mockMenus, req.body.parentId);
      if (parent) {
        if (!parent.children) parent.children = [];
        parent.children.push(newMenu);
      }
    } else {
      mockMenus.push(newMenu);
    }

    res.json({
      code: 200,
      data: null,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/menu/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const menu = findMenuById(mockMenus, id);
    if (menu) {
      Object.assign(menu, updates);
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/menu/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    removeMenuById(mockMenus, id);

    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },

  'PUT /api/menu/updateSort': (req: any, res: any) => {
    const { id, sort } = req.body;
    const menu = findMenuById(mockMenus, id);
    if (menu) {
      menu.sort = sort;
    }

    res.json({
      code: 200,
      data: null,
      message: '排序更新成功',
      success: true,
    });
  },
};
