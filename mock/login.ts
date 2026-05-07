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

  'POST /api/auth/email/code': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '验证码发送成功',
      success: true,
    });
  },

  'POST /api/auth/forgot-password': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '密码重置成功',
      success: true,
    });
  },
};
