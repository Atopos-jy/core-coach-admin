/**
 * 游戏类型全局状态
 * 缓存启用的游戏类型列表，供游戏方案列表、管理员收藏等页面使用
 */

import { getGamePropertyList } from '@/services/game';
import type { GamePropertyInfo } from '@/types/gameProperty';
import { useMemo, useState } from 'react';

const useGameModel = () => {
  const [gameTypeList, setGameTypeList] = useState<GamePropertyInfo[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchGameTypes = async () => {
    setLoading(true);
    try {
      const res = await getGamePropertyList({
        status: 1,
        page: 1,
        page_size: 100,
      });
      setGameTypeList(res.list || []);
      setLoaded(true);
    } catch {
      // 拦截器统一处理错误提示
    } finally {
      setLoading(false);
    }
  };

  const gameTypeEnum = useMemo(() => {
    const enumMap: Record<string, { text: string }> = {};
    gameTypeList.forEach((item) => {
      enumMap[item.name] = { text: item.name };
    });
    return enumMap;
  }, [gameTypeList]);

  return {
    gameTypeList,
    gameTypeEnum,
    loaded,
    loading,
    fetchGameTypes,
  };
};

export default useGameModel;
