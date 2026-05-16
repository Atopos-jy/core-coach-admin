/**
 * 文件名: mock/gameProperty.ts
 * 功能: 游戏属性 Mock 数据
 * 所属模块: 游戏管理
 */

import type { GamePropertyInfo } from '@/types/gameProperty';

// 模拟游戏属性数据
const gamePropertyList: GamePropertyInfo[] = [
  {
    id: 1,
    name: '循环式',
    color: 'blue',
    description: '以奔跑和追逐为主要活动形式的游戏',
    gameCount: 15,
    status: 1,
    createdAt: '2024-05-20 10:00:00',
  },
  {
    id: 2,
    name: '往返式',
    color: 'green',
    description: '需要快速反应和执行指令的游戏',
    gameCount: 12,
    status: 1,
    createdAt: '2024-05-20 10:05:00',
  },
  {
    id: 3,
    name: '散点式',
    color: 'orange',
    description: '通过模仿和表演进行的游戏',
    gameCount: 8,
    status: 1,
    createdAt: '2024-05-20 10:10:00',
  },
];

export default {
  // 获取游戏属性列表
  'GET /api/game-properties/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, name, status } = req.query;

    let filteredList = [...gamePropertyList];

    // 按名称筛选
    if (name) {
      filteredList = filteredList.filter((item) => item.name.includes(name));
    }

    // 按状态筛选
    if (status !== undefined) {
      filteredList = filteredList.filter(
        (item) => item.status === Number(status),
      );
    }

    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    const list = filteredList.slice(start, end);

    res.json({
      success: true,
      data: {
        list,
        total: filteredList.length,
      },
    });
  },

  // 获取游戏属性详情
  'GET /api/game-properties/:id': (req: any, res: any) => {
    const { id } = req.params;
    const property = gamePropertyList.find((item) => item.id === Number(id));
    if (property) {
      res.json({
        success: true,
        data: property,
      });
    } else {
      res.status(404).json({
        success: false,
        message: '标签不存在',
      });
    }
  },

  // 创建游戏属性
  'POST /api/game-properties/create': (req: any, res: any) => {
    const newProperty = {
      id: Date.now(),
      ...req.body,
      gameCount: 0,
      createdAt: new Date().toISOString(),
    };
    gamePropertyList.unshift(newProperty);
    res.json({
      success: true,
      data: newProperty,
    });
  },

  // 更新游戏属性
  'PUT /api/game-properties/update': (req: any, res: any) => {
    const { id } = req.body;
    const index = gamePropertyList.findIndex((item) => item.id === Number(id));
    if (index > -1) {
      gamePropertyList[index] = {
        ...gamePropertyList[index],
        ...req.body,
      };
      res.json({
        success: true,
        data: gamePropertyList[index],
      });
    } else {
      res.status(404).json({
        success: false,
        message: '标签不存在',
      });
    }
  },

  // 更新游戏属性状态
  'POST /api/game-properties/updateStatus': (req: any, res: any) => {
    const { id, status } = req.body;
    const index = gamePropertyList.findIndex((item) => item.id === Number(id));
    if (index > -1) {
      gamePropertyList[index].status = status;
      res.json({
        success: true,
      });
    } else {
      res.status(404).json({
        success: false,
        message: '标签不存在',
      });
    }
  },

  // 删除游戏属性
  'DELETE /api/game-properties/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = gamePropertyList.findIndex((item) => item.id === Number(id));
    if (index > -1) {
      gamePropertyList.splice(index, 1);
      res.json({
        success: true,
      });
    } else {
      res.status(404).json({
        success: false,
        message: '标签不存在',
      });
    }
  },
};
