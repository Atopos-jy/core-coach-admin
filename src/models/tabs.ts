import { history } from '@umijs/max';
import { useCallback, useState } from 'react';

export interface TabItem {
  key: string;
  label: string;
  closable?: boolean;
}

export default () => {
  const [tabs, setTabs] = useState<TabItem[]>([
    { key: '/dashboard', label: '控制台', closable: false },
  ]);
  const [activeKey, setActiveKey] = useState<string>('/dashboard');

  const addTab = useCallback((tab: TabItem) => {
    setTabs((prev) => {
      if (prev.find((t) => t.key === tab.key)) {
        return prev;
      }
      return [...prev, tab];
    });
    setActiveKey(tab.key);
  }, []);

  const removeTab = useCallback(
    (targetKey: string) => {
      setTabs((prev) => {
        const targetIndex = prev.findIndex((t) => t.key === targetKey);
        const newTabs = prev.filter((t) => t.key !== targetKey);

        if (newTabs.length && activeKey === targetKey) {
          const { key } =
            newTabs[
              targetIndex === newTabs.length ? targetIndex - 1 : targetIndex
            ];
          setActiveKey(key);
          history.push(key);
        }
        return newTabs;
      });
    },
    [activeKey],
  );

  const closeOthers = useCallback((currentKey: string) => {
    setTabs((prev) => {
      const fixedTabs = prev.filter((t) => t.closable === false);
      const currentTab = prev.find((t) => t.key === currentKey);
      if (currentTab && currentTab.closable !== false) {
        return [...fixedTabs, currentTab];
      }
      return fixedTabs;
    });
    setActiveKey(currentKey);
    history.push(currentKey);
  }, []);

  const closeAll = useCallback(() => {
    setTabs((prev) => {
      const fixedTabs = prev.filter((t) => t.closable === false);
      if (fixedTabs.length) {
        setActiveKey(fixedTabs[0].key);
        history.push(fixedTabs[0].key);
      }
      return fixedTabs;
    });
  }, []);

  return {
    tabs,
    activeKey,
    setActiveKey,
    addTab,
    removeTab,
    closeOthers,
    closeAll,
  };
};
