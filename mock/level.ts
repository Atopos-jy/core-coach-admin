const mockLevels = [
  {
    id: 1,
    name: '免费',
    weight: 1,
    permissions: {
      dailyQA: 5,
      hasGameCreation: false,
      hasVideoAnalysis: false,
      hasLessonPlan: false,
      hasGameMusic: false,
      hasImageGeneration: false,
      accessibleLibraries: ['basic'],
      monthlyMusicLimit: 0,
      monthlyImageLimit: 0,
    },
    coachCount: 45,
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 2,
    name: '一级会员',
    weight: 2,
    permissions: {
      dailyQA: 20,
      hasGameCreation: true,
      hasVideoAnalysis: false,
      hasLessonPlan: true,
      hasGameMusic: false,
      hasImageGeneration: false,
      accessibleLibraries: ['basic', 'advanced'],
      monthlyMusicLimit: 5,
      monthlyImageLimit: 10,
    },
    coachCount: 35,
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 3,
    name: '二级会员',
    weight: 3,
    permissions: {
      dailyQA: 50,
      hasGameCreation: true,
      hasVideoAnalysis: true,
      hasLessonPlan: true,
      hasGameMusic: true,
      hasImageGeneration: false,
      accessibleLibraries: ['basic', 'advanced', 'game'],
      monthlyMusicLimit: 20,
      monthlyImageLimit: 30,
    },
    coachCount: 28,
    createTime: '2024-01-01 00:00:00',
  },
  {
    id: 4,
    name: '三级会员',
    weight: 4,
    permissions: {
      dailyQA: -1,
      hasGameCreation: true,
      hasVideoAnalysis: true,
      hasLessonPlan: true,
      hasGameMusic: true,
      hasImageGeneration: true,
      accessibleLibraries: ['basic', 'advanced', 'game', 'music', 'image'],
      monthlyMusicLimit: -1,
      monthlyImageLimit: -1,
    },
    coachCount: 20,
    createTime: '2024-01-01 00:00:00',
  },
];

export default {
  'GET /api/level/list': (req: any, res: any) => {
    res.json({
      code: 200,
      data: mockLevels,
      message: '获取成功',
      success: true,
    });
  },

  'POST /api/level/create': (req: any, res: any) => {
    const newLevel = {
      id: mockLevels.length + 1,
      ...req.body,
      coachCount: 0,
      createTime: new Date().toLocaleString('zh-CN'),
    };
    mockLevels.push(newLevel);

    res.json({
      code: 200,
      data: null,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/level/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const level = mockLevels.find((l) => l.id === id);
    if (level) {
      Object.assign(level, updates);
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/level/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const index = mockLevels.findIndex((l) => l.id === id);
    if (index > -1) {
      mockLevels.splice(index, 1);
    }

    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },

  'POST /api/level/updateOrder': (req: any, res: any) => {
    res.json({
      code: 200,
      data: null,
      message: '排序更新成功',
      success: true,
    });
  },
};
