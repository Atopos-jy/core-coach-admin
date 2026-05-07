const mockLogs = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  operator: ['admin', 'user1', 'user2'][i % 3],
  operatorId: (i % 3) + 1,
  actionType: ['修改等级', '新增等级', '编辑权限', '删除等级', '批量修改等级'][
    i % 5
  ],
  targetType: ['教练', '等级'][i % 2],
  targetName: `目标${i + 1}`,
  detail: `从状态A变更为状态B`,
  createTime: `2024-03-${String((i % 28) + 1).padStart(2, '0')} ${String(
    i % 24,
  ).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}:00`,
}));

export default {
  'GET /api/log/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, actionType, operator } = req.query;

    let filtered = [...mockLogs];

    if (actionType) {
      filtered = filtered.filter((l) => l.actionType === actionType);
    }
    if (operator) {
      filtered = filtered.filter((l) => l.operator.includes(operator));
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

  'GET /api/log/export': (req: any, res: any) => {
    res.set('Content-Type', 'application/vnd.ms-excel');
    res.send('Mock Log Excel Data');
  },
};
