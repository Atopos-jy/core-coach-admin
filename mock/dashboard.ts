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
};
