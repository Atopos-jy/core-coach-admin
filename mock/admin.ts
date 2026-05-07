export default {
  'GET /api/admin/list': (req: any, res: any) => {
    res.json({
      code: 200,
      data: [
        {
          id: 1,
          username: 'admin',
          role: 'super',
          lastLoginIp: '192.168.1.100',
          lastLoginTime: '2024-03-15 10:30:00',
          status: 1,
        },
        {
          id: 2,
          username: 'user1',
          role: 'normal',
          lastLoginIp: '192.168.1.101',
          lastLoginTime: '2024-03-14 15:20:00',
          status: 1,
        },
        {
          id: 3,
          username: 'user2',
          role: 'normal',
          lastLoginIp: '192.168.1.102',
          lastLoginTime: '2024-03-13 09:10:00',
          status: 0,
        },
      ],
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
