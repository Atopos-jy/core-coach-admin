// 生成随机标签ID（每个用户随机分配1个标签）
const generateRandomTag = (userId: number) => {
  const allTagIds = [1000, 1001, 1002, 1003, 1004]; // 1000 是默认标签
  return allTagIds[userId % allTagIds.length];
};

// 生成随机头像
const generateAvatar = (id: number) => {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`;
};

const mockCoaches = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  avatar: generateAvatar(i + 1),
  nickname: `用户${i + 1}`,
  tagId: generateRandomTag(i + 1), // 会员标签ID
  status: i % 10 === 0 ? 0 : 1, // 每10个用户有1个禁用
  createdAt: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String(
    (i % 28) + 1,
  ).padStart(2, '0')} ${String(i % 24).padStart(2, '0')}:${String(
    i % 60,
  ).padStart(2, '0')}:00`,
  registerTime: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String(
    (i % 28) + 1,
  ).padStart(2, '0')} 10:00:00`,
  lastLoginTime: `2024-03-${String((i % 28) + 1).padStart(2, '0')} ${String(
    i % 24,
  ).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}:00`,
  maxDevices: [0, 1, 2, 3, 5][i % 5], // 最大设备数
}));

// 导出 mockCoaches 供其他 mock 文件使用
export { mockCoaches };

export default {
  'GET /api/coach/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, nickname, tagId, status } = req.query;

    let filtered = [...mockCoaches];

    // 按昵称筛选
    if (nickname) {
      filtered = filtered.filter((c) => c.nickname.includes(nickname));
    }

    // 按标签筛选（支持从标签管理页跳转过来）
    if (tagId) {
      filtered = filtered.filter((c) => c.tagId === Number(tagId));
    }

    // 按状态筛选
    if (status !== undefined) {
      filtered = filtered.filter((c) => c.status === Number(status));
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

  'GET /api/coach/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const coach = mockCoaches.find((c) => c.id === id);

    if (coach) {
      res.json({
        code: 200,
        data: coach,
        message: '获取成功',
        success: true,
      });
    } else {
      res.status(404).json({
        code: 404,
        data: null,
        message: '用户不存在',
        success: false,
      });
    }
  },

  'POST /api/coach/batchUpdateStatus': (req: any, res: any) => {
    const { ids, status } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '请选择要修改的用户',
        success: false,
      });
      return;
    }

    ids.forEach((id: number) => {
      const coach = mockCoaches.find((c) => c.id === id);
      if (coach) {
        coach.status = status;
      }
    });

    res.json({
      code: 200,
      data: null,
      message: `批量${status === 1 ? '启用' : '禁用'}成功`,
      success: true,
    });
  },

  'POST /api/coach/updateStatus': (req: any, res: any) => {
    const { id, status } = req.body;

    if (!id || status === undefined) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '参数错误',
        success: false,
      });
      return;
    }

    const coach = mockCoaches.find((c) => c.id === id);
    if (!coach) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '用户不存在',
        success: false,
      });
      return;
    }

    coach.status = status;

    res.json({
      code: 200,
      data: null,
      message: `${status === 1 ? '启用' : '禁用'}成功`,
      success: true,
    });
  },

  'PUT /api/coach/update': (req: any, res: any) => {
    const { id, tagId, maxDevices, status, ...updates } = req.body;
    const coach = mockCoaches.find((c) => c.id === id);

    if (!coach) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '用户不存在',
        success: false,
      });
      return;
    }

    // 更新基础信息
    Object.assign(coach, updates);

    // 更新标签
    if (tagId !== undefined) {
      coach.tagId = tagId;
    }

    // 更新状态
    if (status !== undefined) {
      coach.status = status;
    }

    // 更新最大设备数
    if (maxDevices !== undefined) {
      coach.maxDevices = maxDevices;
    }

    res.json({
      code: 200,
      data: coach,
      message: '更新成功',
      success: true,
    });
  },

  'POST /api/coach/create': (req: any, res: any) => {
    const { nickname, phone, avatar } = req.body;
    const newId = Math.max(...mockCoaches.map((c) => c.id)) + 1;
    const now = new Date().toLocaleString('zh-CN', { hour12: false });

    const newCoach = {
      id: newId,
      avatar: avatar || generateAvatar(newId),
      nickname: nickname || `用户${newId}`,
      phone: phone || `138${String(newId).padStart(8, '0')}`,
      tagId: 1000, // 新用户默认使用基础问答功能标签
      status: 1,
      createdAt: now,
      registerTime: now,
      lastLoginTime: now,
      maxDevices: 0, // 默认不限制设备数
    };

    mockCoaches.push(newCoach);

    res.json({
      code: 200,
      data: newCoach,
      message: '创建成功',
      success: true,
    });
  },

  'DELETE /api/coach/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const index = mockCoaches.findIndex((c) => c.id === id);

    if (index > -1) {
      mockCoaches.splice(index, 1);
      res.json({
        code: 200,
        data: null,
        message: '删除成功',
        success: true,
      });
    } else {
      res.status(404).json({
        code: 404,
        data: null,
        message: '用户不存在',
        success: false,
      });
    }
  },

  'GET /api/coach/export': (req: any, res: any) => {
    res.set('Content-Type', 'application/vnd.ms-excel');
    res.send('Mock Excel Data');
  },
};
