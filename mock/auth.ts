const mockToken = 'mock-jwt-token-' + Date.now();

const mockUserInfo = {
  id: 1,
  username: 'admin',
  role: 'super',
  avatar: '',
};

const mockCaptchaImage =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDAiIGZpbGw9IiM0ZTc5YjkiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZmZiIgZm9udC1zaXplPSIxOCIgZm9udC1mYW1pbHk9IkFyaWFsIj4xMjM0NTY8L3RleHQ+PC9zdmc+';

export default {
  'POST /api/auth/login': (req: any, res: any) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '123456') {
      res.json({
        code: 200,
        data: {
          token: mockToken,
          userInfo: mockUserInfo,
        },
        message: '登录成功',
        success: true,
      });
    } else {
      res.status(401).json({
        code: 401,
        data: null,
        message: '账号或密码错误',
        success: false,
      });
    }
  },

  'GET /api/auth/captcha': (req: any, res: any) => {
    res.json({
      code: 200,
      data: {
        image: mockCaptchaImage,
        captchaId: 'mock-captcha-' + Date.now(),
      },
      message: '获取成功',
      success: true,
    });
  },

  'GET /api/dashboard/stats': (req: any, res: any) => {
    res.json({
      code: 200,
      data: {
        totalCoaches: 128,
        levelDistribution: [
          { name: '免费', value: 45 },
          { name: '一级会员', value: 35 },
          { name: '二级会员', value: 28 },
          { name: '三级会员', value: 20 },
        ],
        todayActive: 56,
        coachCountByStore: [
          { name: '北京店', value: 32 },
          { name: '上海店', value: 28 },
          { name: '广州店', value: 25 },
          { name: '深圳店', value: 22 },
          { name: '成都店', value: 21 },
        ],
      },
      message: '获取成功',
      success: true,
    });
  },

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

  'POST /api/auth/logout': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '退出成功',
      success: true,
    });
  },

  'POST /api/auth/register': (req: any, res: any) => {
    const { username } = req.body;
    res.json({
      code: 200,
      data: {
        token: 'mock-jwt-token-' + Date.now(),
        userInfo: {
          id: Date.now(),
          username: username || 'newuser',
          role: 'normal',
          avatar: '',
        },
      },
      message: '注册成功',
      success: true,
    });
  },
};
