const mockCoaches = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  avatar: '',
  nickname: `教练${i + 1}`,
  phone: `138${String(i).padStart(8, '0')}`,
  storeId: (i % 5) + 1,
  storeName: ['北京店', '上海店', '广州店', '深圳店', '成都店'][i % 5],
  levelId: (i % 4) + 1,
  levelName: ['免费', '一级会员', '二级会员', '三级会员'][i % 4],
  registerTime: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String(
    (i % 28) + 1,
  ).padStart(2, '0')} 10:00:00`,
  lastLoginTime: `2024-03-${String((i % 28) + 1).padStart(2, '0')} ${String(
    i % 24,
  ).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}:00`,
  status: 1,
}));

export default {
  'GET /api/coach/list': (req: any, res: any) => {
    const {
      current = 1,
      pageSize = 10,
      nickname,
      phone,
      storeId,
      levelId,
    } = req.query;

    let filtered = [...mockCoaches];

    if (nickname) {
      filtered = filtered.filter((c) => c.nickname.includes(nickname));
    }
    if (phone) {
      filtered = filtered.filter((c) => c.phone.includes(phone));
    }
    if (storeId) {
      filtered = filtered.filter((c) => c.storeId === Number(storeId));
    }
    if (levelId) {
      filtered = filtered.filter((c) => c.levelId === Number(levelId));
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
        message: '教练不存在',
        success: false,
      });
    }
  },

  'POST /api/coach/updateLevel': (req: any, res: any) => {
    const { id, levelId } = req.body;
    const coach = mockCoaches.find((c) => c.id === id);
    if (coach) {
      coach.levelId = levelId;
      coach.levelName = ['免费', '一级会员', '二级会员', '三级会员'][
        levelId - 1
      ];
    }

    res.json({
      code: 200,
      data: null,
      message: '修改成功',
      success: true,
    });
  },

  'POST /api/coach/batchUpdateLevel': (req: any, res: any) => {
    const { ids, levelId } = req.body;
    ids.forEach((id: number) => {
      const coach = mockCoaches.find((c) => c.id === id);
      if (coach) {
        coach.levelId = levelId;
        coach.levelName = ['免费', '一级会员', '二级会员', '三级会员'][
          levelId - 1
        ];
      }
    });

    res.json({
      code: 200,
      data: null,
      message: '批量修改成功',
      success: true,
    });
  },

  'PUT /api/coach/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const coach = mockCoaches.find((c) => c.id === id);
    if (coach) {
      Object.assign(coach, updates);
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'GET /api/coach/export': (req: any, res: any) => {
    res.set('Content-Type', 'application/vnd.ms-excel');
    res.send('Mock Excel Data');
  },
};
