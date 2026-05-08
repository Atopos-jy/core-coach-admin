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
    name: '系统管理',
    type: 'directory',
    sort: 0,
    status: 1,
    icon: 'SettingOutlined',
    path: '/system',
    createTime: '2024-01-01 00:00:00',
    children: [
      {
        id: 11,
        name: '用户管理',
        type: 'menu',
        parentId: 1,
        sort: 1,
        permission: 'system:user:list',
        componentPath: 'system/user/index',
        status: 1,
        icon: 'UserOutlined',
        path: '/system/user',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 12,
        name: '角色管理',
        type: 'menu',
        parentId: 1,
        sort: 2,
        permission: 'system:role:list',
        componentPath: 'system/role/index',
        status: 1,
        icon: 'TeamOutlined',
        path: '/system/role',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 13,
        name: '菜单管理',
        type: 'menu',
        parentId: 1,
        sort: 3,
        permission: 'system:menu:list',
        componentPath: 'system/menu/index',
        status: 1,
        icon: 'MenuOutlined',
        path: '/system/menu',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 14,
        name: '用户查询',
        type: 'button',
        parentId: 11,
        sort: 1,
        permission: 'system:user:query',
        status: 1,
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 15,
        name: '用户新增',
        type: 'button',
        parentId: 11,
        sort: 2,
        permission: 'system:user:add',
        status: 1,
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 16,
        name: '用户修改',
        type: 'button',
        parentId: 11,
        sort: 3,
        permission: 'system:user:edit',
        status: 1,
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 17,
        name: '用户删除',
        type: 'button',
        parentId: 11,
        sort: 4,
        permission: 'system:user:remove',
        status: 1,
        createTime: '2024-01-01 00:00:00',
      },
    ],
  },
  {
    id: 2,
    name: '业务管理',
    type: 'directory',
    sort: 1,
    status: 1,
    icon: 'AppstoreOutlined',
    path: '/business',
    createTime: '2024-01-01 00:00:00',
    children: [
      {
        id: 21,
        name: '教练管理',
        type: 'menu',
        parentId: 2,
        sort: 1,
        permission: 'business:coach:list',
        componentPath: 'business/coach/index',
        status: 1,
        icon: 'TeamOutlined',
        path: '/business/coach',
        createTime: '2024-01-01 00:00:00',
      },
      {
        id: 22,
        name: '会员等级',
        type: 'menu',
        parentId: 2,
        sort: 2,
        permission: 'business:level:list',
        componentPath: 'business/level/index',
        status: 1,
        icon: 'CrownOutlined',
        path: '/business/level',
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
