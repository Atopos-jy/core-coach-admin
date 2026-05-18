const mockRoles = [
  {
    id: 1,
    name: '超级管理员',
    code: 'super_admin',
    status: 1,
    permissions: [
      'dashboard',
      'user',
      'user.view',
      'user.create',
      'user.edit',
      'user.delete',
    ],
    createTime: '2024-01-15 09:30:21',
    remark: '系统最高权限，拥有所有操作权限',
  },
  {
    id: 2,
    name: '系统管理员',
    code: 'system_admin',
    status: 1,
    permissions: ['dashboard', 'user', 'user.view', 'user.edit'],
    createTime: '2024-02-20 14:12:33',
    remark: '系统管理相关权限',
  },
  {
    id: 3,
    name: '内容管理员',
    code: 'content_admin',
    status: 1,
    permissions: [
      'dashboard',
      'game',
      'game.view',
      'game.create',
      'game.edit',
      'game.delete',
    ],
    createTime: '2024-03-10 11:55:02',
    remark: '内容管理相关权限',
  },
  {
    id: 4,
    name: '运营管理员',
    code: 'operation_admin',
    status: 1,
    permissions: ['dashboard', 'user', 'user.view'],
    createTime: '2024-03-18 10:22:11',
    remark: '运营管理相关权限',
  },
  {
    id: 5,
    name: '财务管理员',
    code: 'finance_admin',
    status: 0,
    permissions: ['dashboard'],
    createTime: '2024-04-01 16:45:12',
    remark: '财务管理相关权限',
  },
  {
    id: 6,
    name: '客服专员',
    code: 'customer_service',
    status: 1,
    permissions: ['dashboard', 'user', 'user.view'],
    createTime: '2024-04-10 13:27:48',
    remark: '客服工单及用户相关权限',
  },
];

export default {
  'GET /api/role/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, name, code, status } = req.query;

    let filtered = [...mockRoles];

    if (name) {
      filtered = filtered.filter((r) => r.name.includes(name));
    }
    if (code) {
      filtered = filtered.filter((r) => r.code.includes(code));
    }
    if (status !== undefined && status !== '') {
      filtered = filtered.filter((r) => r.status === Number(status));
    }

    const start = (current - 1) * pageSize;
    const end = start + pageSize;

    res.json({
      code: 200,
      data: {
        list: filtered.slice(start, end),
        total: filtered.length,
      },
      message: '获取成功',
      success: true,
    });
  },

  'POST /api/role/create': (req: any, res: any) => {
    const newRole = {
      id: mockRoles.length + 1,
      code: `role_${String(mockRoles.length + 1).padStart(3, '0')}`,
      ...req.body,
      createTime: new Date().toLocaleString('zh-CN'),
    };
    mockRoles.push(newRole);

    res.json({
      code: 200,
      data: null,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/role/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const role = mockRoles.find((r) => r.id === id);
    if (role) {
      Object.assign(role, updates);
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/role/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const index = mockRoles.findIndex((r) => r.id === id);
    if (index > -1) {
      mockRoles.splice(index, 1);
    }

    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },

  'POST /api/role/batchDelete': (req: any, res: any) => {
    const { ids } = req.body;
    ids.forEach((id: number) => {
      const index = mockRoles.findIndex((r) => r.id === id);
      if (index > -1) {
        mockRoles.splice(index, 1);
      }
    });

    res.json({
      code: 200,
      data: null,
      message: '批量删除成功',
      success: true,
    });
  },

  'PUT /api/role/updateStatus': (req: any, res: any) => {
    const { id, status } = req.body;
    const role = mockRoles.find((r) => r.id === id);
    if (role) {
      role.status = status;
    }

    res.json({
      code: 200,
      data: null,
      message: '状态更新成功',
      success: true,
    });
  },

  'GET /api/role/export': (req: any, res: any) => {
    res.set('Content-Type', 'application/vnd.ms-excel');
    res.send('Mock Role Excel Data');
  },
};
