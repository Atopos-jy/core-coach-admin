const mockAdmins = [
  {
    id: 1,
    username: 'admin001',
    realName: '李大',
    email: '138****8888@qq.com',
    role: 'super_admin',
    lastLoginIp: '192.168.1.100',
    lastLoginTime: '2024-05-28 10:35:22',
    createTime: '2024-01-15 09:30:21',
    status: 1,
  },
  {
    id: 2,
    username: 'admin002',
    realName: '李四',
    email: '139****6666@qq.com',
    role: 'system_admin',
    lastLoginIp: '192.168.1.101',
    lastLoginTime: '2024-05-27 16:22:18',
    createTime: '2024-02-20 14:12:33',
    status: 1,
  },
  {
    id: 3,
    username: 'admin003',
    realName: '王五',
    email: '137****9999@qq.com',
    role: 'content_admin',
    lastLoginIp: '192.168.1.102',
    lastLoginTime: '2024-05-20 11:05:44',
    createTime: '2024-03-10 11:55:02',
    status: 0,
  },
  {
    id: 4,
    username: 'admin004',
    realName: '赵六',
    email: '136****5555@qq.com',
    role: 'operation_admin',
    lastLoginIp: '',
    lastLoginTime: '',
    createTime: '2024-03-18 10:22:11',
    status: 0,
  },
  {
    id: 5,
    username: 'admin005',
    realName: '孙七',
    email: '138****1234@qq.com',
    role: 'content_admin',
    lastLoginIp: '192.168.1.105',
    lastLoginTime: '2024-05-26 09:18:55',
    createTime: '2024-04-01 16:45:12',
    status: 1,
  },
  {
    id: 6,
    username: 'admin006',
    realName: '周八',
    email: '135****5678@qq.com',
    role: 'customer_service',
    lastLoginIp: '192.168.1.106',
    lastLoginTime: '2024-05-25 14:33:09',
    createTime: '2024-04-10 13:27:48',
    status: 1,
  },
  {
    id: 7,
    username: 'admin007',
    realName: '吴九',
    email: '137****2468@qq.com',
    role: 'super_admin',
    lastLoginIp: '192.168.1.107',
    lastLoginTime: '2024-05-24 17:45:33',
    createTime: '2024-04-18 09:11:36',
    status: 1,
  },
  {
    id: 8,
    username: 'admin008',
    realName: '郑十',
    email: '136****7890@qq.com',
    role: 'operation_admin',
    lastLoginIp: '192.168.1.108',
    lastLoginTime: '2024-05-10 10:10:10',
    createTime: '2024-04-25 11:20:30',
    status: 0,
  },
];

export default {
  'GET /api/admin/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, username, role, status } = req.query;

    let filtered = [...mockAdmins];

    if (username) {
      filtered = filtered.filter((admin) => admin.username.includes(username));
    }
    if (role) {
      filtered = filtered.filter((admin) => admin.role === role);
    }
    if (status !== undefined && status !== '') {
      filtered = filtered.filter((admin) => admin.status === Number(status));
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

  'POST /api/admin/create': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/admin/update': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/admin/:id': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },

  'POST /api/admin/resetPassword/:id': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '密码已重置为默认密码：123456',
      success: true,
    });
  },

  'GET /api/system/config': (req: any, res: any) => {
    res.json({
      code: 200,
      data: {
        defaultLevelId: 1,
        exportFileName: '教练列表_{date}',
        logRetentionDays: 30,
        security: {
          enableCaptcha: true,
          minPasswordLength: 8,
          requireUppercase: true,
          requireNumber: true,
          requireSpecialChar: false,
          loginMaxAttempts: 5,
          lockoutDuration: 15,
        },
      },
      message: '获取成功',
      success: true,
    });
  },

  'PUT /api/system/config': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '配置保存成功',
      success: true,
    });
  },
};
