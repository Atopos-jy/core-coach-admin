import {
  CloseOutlined,
  CloseSquareOutlined,
  ColumnWidthOutlined,
} from '@ant-design/icons';
import { history, useLocation, useModel, useSelectedRoutes } from '@umijs/max';
import { Dropdown, MenuProps, Tabs } from 'antd';
import React, { useEffect } from 'react';

const MultiTabs: React.FC = () => {
  const {
    tabs,
    activeKey,
    setActiveKey,
    addTab,
    removeTab,
    closeOthers,
    closeAll,
  } = useModel('tabs');
  const location = useLocation();
  const selectedRoutes = useSelectedRoutes();

  useEffect(() => {
    const lastRoute = selectedRoutes[selectedRoutes.length - 1];
    if (lastRoute && lastRoute.route && (lastRoute.route as any).name) {
      addTab({
        key: location.pathname,
        label: (lastRoute.route as any).name,
        closable: location.pathname !== '/dashboard',
      });
    }
  }, [location.pathname, selectedRoutes, addTab]);

  useEffect(() => {
    setActiveKey(location.pathname);
  }, [location.pathname, setActiveKey]);

  const onEdit = (targetKey: any, action: 'add' | 'remove') => {
    if (action === 'remove') {
      removeTab(targetKey as string);
    }
  };

  const onChange = (key: string) => {
    setActiveKey(key);
    history.push(key);
  };

  const getMenuItems = (key: string): MenuProps['items'] => [
    {
      key: 'close',
      label: '关闭当前',
      disabled: key === '/dashboard',
      icon: <CloseOutlined />,
      onClick: () => removeTab(key),
    },
    {
      key: 'closeOthers',
      label: '关闭其他',
      icon: <ColumnWidthOutlined />,
      onClick: () => closeOthers(key),
    },
    {
      key: 'closeAll',
      label: '关闭全部',
      icon: <CloseSquareOutlined />,
      onClick: () => closeAll(),
    },
  ];

  return (
    <div
      className="multi-tabs"
      style={{
        background: '#fff',
        padding: '2px 16px 0',
        borderBottom: '1px solid #f0f0f0',
      }}
    >
      <style>{`
        .multi-tabs .ant-tabs-nav {
          margin-bottom: 0 !important;
        }
        .multi-tabs .ant-tabs-tab {
          padding: 4px 16px !important;
          height: 32px !important;
          background: #fff !important;
          border: 1px solid #d9d9d9 !important;
          border-bottom: none !important;
          margin-right: 4px !important;
          border-radius: 4px 4px 0 0 !important;
          transition: all 0.3s;
        }
        .multi-tabs .ant-tabs-tab-active {
          background: #e6f7ff !important;
          border-color: #91d5ff !important;
        }
        .multi-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: #1890ff !important;
        }
        .multi-tabs .ant-tabs-tab:hover {
          border-color: #91d5ff !important;
          color: #1890ff !important;
        }
        .multi-tabs .ant-tabs-nav-wrap {
          padding-top: 4px;
        }
      `}</style>
      <Tabs
        type="editable-card"
        hideAdd
        activeKey={activeKey}
        onChange={onChange}
        onEdit={onEdit}
        items={tabs.map((tab) => ({
          key: tab.key,
          label: (
            <Dropdown
              overlayStyle={{ minWidth: 120 }}
              menu={{ items: getMenuItems(tab.key) }}
              trigger={['contextMenu']}
            >
              <span>{tab.label}</span>
            </Dropdown>
          ),
          closable: tab.closable,
        }))}
        tabBarStyle={{ marginBottom: 0, height: 40 }}
      />
    </div>
  );
};

export default MultiTabs;
