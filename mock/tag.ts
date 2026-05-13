// 会员标签 mock 数据
// 注意：
// 1. id: 1000 是默认标签（基础问答功能），code 为 'default'
// 2. 新用户首次登录时会自动分配默认标签
// 3. 删除其他标签时，可以将用户迁移到默认标签
// 4. 默认标签只有基础权限：个人中心
const mockTags = [
  {
    id: 1000,
    name: '基础问答功能',
    code: 'default',
    color: '#d9d9d9',
    status: 1,
    isDefault: true, // 默认标签
    createdAt: '2024-01-01 00:00:00',
    updatedAt: '2024-01-01 00:00:00',
    features: ['个人中心'], // 默认权限：仅个人中心
    userCount: 0, // 将在运行时计算
  },
  {
    id: 1001,
    name: '核心教练',
    code: 'core_coach',
    color: '#ff7a45',
    status: 1,
    createdAt: '2024-05-01 12:00:00',
    updatedAt: '2024-05-01 12:00:00',
    features: ['查看动作库', '查看教案', '教案导', '会员中心', '个人中心'],
    userCount: 0,
  },
  {
    id: 1002,
    name: 'VIP会员',
    code: 'vip_member',
    color: '#1677ff',
    status: 1,
    createdAt: '2024-05-03 14:20:30',
    updatedAt: '2024-05-03 14:20:30',
    features: ['查看动作库', '查看游戏', '视频学习', '课程预约', '个人中心'],
    userCount: 0,
  },
  {
    id: 1003,
    name: '试用用户',
    code: 'trial_user',
    color: '#52c41a',
    status: 1,
    createdAt: '2024-05-06 09:15:45',
    updatedAt: '2024-05-06 09:15:45',
    features: ['查看动作库', '查看游戏', '视频学习'],
    userCount: 0,
  },
  {
    id: 1004,
    name: '普通会员',
    code: 'normal_member',
    color: '#8c8c8c',
    status: 1,
    createdAt: '2024-05-08 16:40:20',
    updatedAt: '2024-05-08 16:40:20',
    features: ['查看动作库', '会员中心'],
    userCount: 0,
  },
  {
    id: 1005,
    name: '禁用标签',
    code: 'disabled_tag',
    color: '#595959',
    status: 0,
    createdAt: '2024-05-07 11:30:10',
    updatedAt: '2024-05-07 11:30:10',
    features: [],
    userCount: 0,
  },
];

// 从用户数据中导入，用于统计标签关联的用户数
let mockCoaches: any[] = [];
try {
  // 动态导入用户数据
  const userModule = require('./user');
  if (userModule && userModule.mockCoaches) {
    mockCoaches = userModule.mockCoaches;
  }
} catch (e) {
  // 如果导入失败，使用空数组
  mockCoaches = [];
}

// 计算每个标签关联的用户数量
const calculateUserCount = () => {
  mockTags.forEach((tag) => {
    tag.userCount = mockCoaches.filter((user) => user.tagId === tag.id).length;
  });
};

export default {
  'GET /api/tag/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, name, status } = req.query;

    // 每次请求时重新计算用户数量
    calculateUserCount();

    let filtered = [...mockTags];

    if (name) {
      filtered = filtered.filter((tag) => tag.name.includes(name));
    }
    if (status !== undefined) {
      filtered = filtered.filter((tag) => tag.status === Number(status));
    }

    const start = (current - 1) * pageSize;
    const end = start + pageSize;

    res.json({
      code: 200,
      data: {
        list: filtered.slice(start, end),
        total: filtered.length,
        current: Number(current),
        pageSize: Number(pageSize),
      },
      message: '获取成功',
      success: true,
    });
  },

  'GET /api/tag/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const tag = mockTags.find((t) => t.id === id);

    if (tag) {
      res.json({
        code: 200,
        data: tag,
        message: '获取成功',
        success: true,
      });
    } else {
      res.status(404).json({
        code: 404,
        data: null,
        message: '标签不存在',
        success: false,
      });
    }
  },

  'POST /api/tag/create': (req: any, res: any) => {
    const { name, code, color, status, features } = req.body;
    const newTag = {
      id: Math.max(...mockTags.map((t) => t.id)) + 1,
      name,
      code,
      color,
      status: status ?? 1,
      features: features || [],
      userCount: 0, // 新标签初始用户数为0
      createdAt: new Date().toLocaleString('zh-CN'),
      updatedAt: new Date().toLocaleString('zh-CN'),
    };
    mockTags.push(newTag);

    res.json({
      code: 200,
      data: newTag,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/tag/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const tag = mockTags.find((t) => t.id === id);
    if (tag) {
      Object.assign(tag, updates, {
        updatedAt: new Date().toLocaleString('zh-CN'),
      });
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/tag/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const index = mockTags.findIndex((t) => t.id === id);
    if (index > -1) {
      mockTags.splice(index, 1);
    }

    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },
};
