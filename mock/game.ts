/**
 * 文件名: mock/game.ts
 * 功能: 游戏管理 Mock 数据
 * 所属模块: 游戏管理
 */

import type { GameInfo } from '@/types/game';

// 模拟游戏数据
const gameList: GameInfo[] = [
  {
    id: 20001,
    name: '椰树排力赛',
    age: 3,
    gameType: '循环式',
    status: 1,
    createdAt: '2024-05-20 14:30',
  },
  {
    id: 20002,
    name: '彩虹跳跃',
    age: 2,
    gameType: '奔跑/追逐类',
    status: 1,
    createdAt: '2024-05-20 14:31',
  },
  {
    id: 20003,
    name: '海盗大冒险',
    age: 4,
    gameType: '反应/指令类',
    status: 1,
    createdAt: '2024-05-20 14:32',
  },
  {
    id: 20004,
    name: '丛林穿越',
    age: 5,
    gameType: '模仿/表演类',
    status: 0,
    createdAt: '2024-05-20 14:33',
  },
  {
    id: 20005,
    name: '跳跃乐园',
    age: 2,
    gameType: '角色扮演/情境类',
    status: 1,
    createdAt: '2024-05-20 14:34',
  },
  {
    id: 20006,
    name: '智慧小勇士',
    age: 3,
    gameType: '障碍/路线类',
    status: 1,
    createdAt: '2024-05-20 14:35',
  },
];

export default {
  // 获取游戏列表
  'GET /api/games/list': (req: any, res: any) => {
    const { current = 1, pageSize = 10, name, gameType, status } = req.query;

    let filteredList = [...gameList];

    // 按名称筛选
    if (name) {
      filteredList = filteredList.filter((item) => item.name.includes(name));
    }

    // 按游戏形式筛选
    if (gameType) {
      filteredList = filteredList.filter((item) => item.gameType === gameType);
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

  // 获取游戏详情
  'GET /api/games/:id': (req: any, res: any) => {
    const { id } = req.params;
    const game = gameList.find((item) => item.id === Number(id));
    if (game) {
      res.json({
        success: true,
        data: game,
      });
    } else {
      res.status(404).json({
        success: false,
        message: '游戏不存在',
      });
    }
  },

  // 创建游戏
  'POST /api/games/create': (req: any, res: any) => {
    const newGame = {
      id: Date.now(),
      ...req.body,
      createdAt: new Date().toISOString(),
    };
    gameList.unshift(newGame);
    res.json({
      success: true,
      data: newGame,
    });
  },

  // 更新游戏
  'PUT /api/games/update': (req: any, res: any) => {
    const { id } = req.body;
    const index = gameList.findIndex((item) => item.id === Number(id));
    if (index > -1) {
      gameList[index] = {
        ...gameList[index],
        ...req.body,
      };
      res.json({
        success: true,
        data: gameList[index],
      });
    } else {
      res.status(404).json({
        success: false,
        message: '游戏不存在',
      });
    }
  },

  // 更新游戏状态
  'POST /api/games/updateStatus': (req: any, res: any) => {
    const { id, status } = req.body;
    const index = gameList.findIndex((item) => item.id === Number(id));
    if (index > -1) {
      gameList[index].status = status;
      res.json({
        success: true,
      });
    } else {
      res.status(404).json({
        success: false,
        message: '游戏不存在',
      });
    }
  },

  // 删除游戏
  'DELETE /api/games/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = gameList.findIndex((item) => item.id === Number(id));
    if (index > -1) {
      gameList.splice(index, 1);
      res.json({
        success: true,
      });
    } else {
      res.status(404).json({
        success: false,
        message: '游戏不存在',
      });
    }
  },

  // 批量删除游戏
  'POST /api/games/batchDelete': (req: any, res: any) => {
    const { ids } = req.body;
    ids.forEach((id: number) => {
      const index = gameList.findIndex((item) => item.id === id);
      if (index > -1) {
        gameList.splice(index, 1);
      }
    });
    res.json({
      success: true,
    });
  },

  // 批量导入游戏
  'POST /api/games/batchImport': (req: any, res: any) => {
    res.json({
      success: true,
      message: '导入成功',
    });
  },

  // 导出游戏列表
  'GET /api/games/export': (req: any, res: any) => {
    res.json({
      success: true,
      message: '导出成功',
    });
  },
};
