const mockMusic = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name:
    [
      '轻快背景音乐',
      '紧张音效',
      '胜利主题曲',
      '悲伤背景音乐',
      '战斗音效',
      '探索主题曲',
      '温馨背景音乐',
      '恐怖音效',
      '庆典主题曲',
      '宁静背景音乐',
    ][i % 10] + (i > 9 ? ` ${Math.floor(i / 10) + 1}` : ''),
  duration: ['3:45', '4:20', '2:30', '5:15', '3:00'][i % 5],
  category: ['热身', '训练', '放松'][i % 3],
  status: i % 5 === 0 ? 0 : 1,
  createTime: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String(
    (i % 28) + 1,
  ).padStart(2, '0')} ${String(i % 24).padStart(2, '0')}:${String(
    i % 60,
  ).padStart(2, '0')}:00`,
}));

export default {
  'GET /api/music/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, name, category, status } = req.query;

    let filtered = [...mockMusic];

    if (name) {
      filtered = filtered.filter((m) => m.name.includes(name));
    }
    if (category) {
      filtered = filtered.filter((m) => m.category === category);
    }
    if (status !== undefined && status !== '') {
      filtered = filtered.filter((m) => m.status === Number(status));
    }

    const start = (current - 1) * pageSize;
    const end = start + pageSize;

    res.json({
      success: true,
      data: {
        list: filtered.slice(start, end),
        total: filtered.length,
      },
    });
  },

  'POST /api/music/create': (req: any, res: any) => {
    const newMusic = {
      id: mockMusic.length + 1,
      ...req.body,
      status: 1,
      createTime: new Date().toLocaleString('zh-CN'),
    };
    mockMusic.push(newMusic);

    res.json({
      code: 200,
      data: null,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/music/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const music = mockMusic.find((m) => m.id === id);
    if (music) {
      Object.assign(music, updates);
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/music/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const index = mockMusic.findIndex((m) => m.id === id);
    if (index > -1) {
      mockMusic.splice(index, 1);
    }

    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },

  'POST /api/music/batchDelete': (req: any, res: any) => {
    const { ids } = req.body;
    ids.forEach((id: number) => {
      const index = mockMusic.findIndex((m) => m.id === id);
      if (index > -1) {
        mockMusic.splice(index, 1);
      }
    });

    res.json({
      code: 200,
      data: null,
      message: '批量删除成功',
      success: true,
    });
  },

  'POST /api/music/updateStatus': (req: any, res: any) => {
    const { id, status } = req.body;
    const music = mockMusic.find((m) => m.id === id);
    if (music) {
      music.status = status;
    }

    res.json({
      code: 200,
      data: null,
      message: '状态更新成功',
      success: true,
    });
  },
};
