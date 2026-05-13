// d:\xiangmu\last\web\core-coach-web\mock\dashboard.ts
export default {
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

  'GET /api/dashboard/timeline': (req: any, res: any) => {
    res.json({
      code: 200,
      data: [
        {
          avatar: '头像',
          username: 'admin',
          event: '系统上线',
          time: '2026-05-01 10:00:00',
          state: '成功',
        },
        {
          avatar: '头像',
          username: 'admin',
          event: '新增教练账号',
          time: '2026-05-02 14:30:00',
          state: '成功',
        },
        {
          avatar: '头像',
          username: 'admin',
          event: '会员等级调整',
          time: '2026-05-03 09:15:00',
          state: '成功',
        },
        {
          avatar: '头像',
          username: 'admin',
          event: '动作库更新',
          time: '2026-05-04 16:45:00',
          state: '成功',
        },
        {
          avatar: '头像',
          username: 'admin',
          event: '动作库更新',
          time: '2026-05-04 16:45:00',
          state: '成功',
        },
      ],
    });
  },
};
