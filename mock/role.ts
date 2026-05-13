const mockRoles = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  code: `role_${String(i + 1).padStart(3, '0')}`,
  name: [
    '超级管理员',
    '普通角色',
    '运营人员',
    '客服人员',
    '财务人员',
    '审核人员',
    '数据分析师',
    '内容编辑',
    '技术支持',
    '访客',
  ][i],
  permissionKey: [
    'admin',
    'common',
    'operation',
    'customer',
    'finance',
    'audit',
    'analyst',
    'editor',
    'tech',
    'guest',
  ][i],
  sort: i + 1,
  status: i < 8 ? 1 : 0,
  createTime: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String(
    (i % 28) + 1,
  ).padStart(2, '0')} ${String(10 + (i % 12)).padStart(2, '0')}:${String(
    (i * 5) % 60,
  ).padStart(2, '0')}:00`,
  remark:
    i === 0
      ? '系统内置角色，不可删除'
      : i === 1
      ? '默认角色，拥有基础权限'
      : '',
}));

export default {
  'GET /api/role/list': (req: any, res: any) => {
    const {
      current = 1,
      pageSize = 10,
      name,
      permissionKey,
      status,
      createTimeStart,
      createTimeEnd,
    } = req.query;

    let filtered = [...mockRoles];

    if (name) {
      filtered = filtered.filter((r) => r.name.includes(name));
    }
    if (permissionKey) {
      filtered = filtered.filter((r) =>
        r.permissionKey.includes(permissionKey),
      );
    }
    if (status !== undefined && status !== '') {
      filtered = filtered.filter((r) => r.status === Number(status));
    }
    if (createTimeStart) {
      filtered = filtered.filter((r) => r.createTime >= createTimeStart);
    }
    if (createTimeEnd) {
      filtered = filtered.filter((r) => r.createTime <= createTimeEnd);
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

  'POST /api/role/create': (req: any, res: any) => {
    const newRole = {
      id: mockRoles.length + 1,
      code: `role_${String(mockRoles.length + 1).padStart(3, '0')}`,
      ...req.body,
      createTime: new Date().toLocaleString('zh-CN'),
    };
    mockRoles.push(newRole);

    res.json({
      code: 200,
      data: null,
      message: '创建成功',
      success: true,
    });
  },

  'PUT /api/role/update': (req: any, res: any) => {
    const { id, ...updates } = req.body;
    const role = mockRoles.find((r) => r.id === id);
    if (role) {
      Object.assign(role, updates);
    }

    res.json({
      code: 200,
      data: null,
      message: '更新成功',
      success: true,
    });
  },

  'DELETE /api/role/:id': (req: any, res: any) => {
    const id = Number(req.params.id);
    const index = mockRoles.findIndex((r) => r.id === id);
    if (index > -1) {
      mockRoles.splice(index, 1);
    }

    res.json({
      code: 200,
      data: null,
      message: '删除成功',
      success: true,
    });
  },

  'POST /api/role/batchDelete': (req: any, res: any) => {
    const { ids } = req.body;
    ids.forEach((id: number) => {
      const index = mockRoles.findIndex((r) => r.id === id);
      if (index > -1) {
        mockRoles.splice(index, 1);
      }
    });

    res.json({
      code: 200,
      data: null,
      message: '批量删除成功',
      success: true,
    });
  },

  'PUT /api/role/updateStatus': (req: any, res: any) => {
    const { id, status } = req.body;
    const role = mockRoles.find((r) => r.id === id);
    if (role) {
      role.status = status;
    }

    res.json({
      code: 200,
      data: null,
      message: '状态更新成功',
      success: true,
    });
  },

  'GET /api/role/export': (req: any, res: any) => {
    res.set('Content-Type', 'application/vnd.ms-excel');
    res.send('Mock Role Excel Data');
  },
};
