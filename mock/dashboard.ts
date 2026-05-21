// d:\xiangmu\last\web\core-coach-web\mock\dashboard.ts
export default {
  'GET /api/dashboard/status': (req: any, res: any) => {
    res.json({
      code: 200,
      data: {
        coach_count: 128,
        today_active: 56,
        paid_member_count: 83,
        new_users_today: 15,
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
