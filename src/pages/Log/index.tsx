import { exportLogList, getLogList } from '@/services/log';
import type { LogInfo, LogListParams } from '@/types';
import { DownloadOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Button, message } from 'antd';
import dayjs from 'dayjs';
import React, { useRef } from 'react';

const LogList: React.FC = () => {
  const actionRef = useRef<ActionType>();

  const columns: ProColumns<LogInfo>[] = [
    {
      title: '操作者',
      dataIndex: 'operator',
      width: '20%',
      search: false, // 不在搜索框中显示
    },
    {
      title: '操作类型',
      dataIndex: 'actionType',
      width: '20%',
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '修改等级', value: '修改等级' },
          { label: '新增等级', value: '新增等级' },
          { label: '编辑权限', value: '编辑权限' },
          { label: '删除等级', value: '删除等级' },
          { label: '批量修改等级', value: '批量修改等级' },
        ],
      },
    },
    {
      title: '目标对象',
      dataIndex: 'targetName',
      width: '20%',
    },
    {
      title: '变更详情',
      dataIndex: 'detail',
      width: '20%',
      ellipsis: true,
    },
    {
      title: '操作时间',
      dataIndex: 'createTime',
      width: '20%',
      valueType: 'dateTime',
    },
  ];

  const handleExport = async () => {
    try {
      const params: LogListParams = {};
      const res = await exportLogList(params);
      const blob = new Blob([res as any], { type: 'application/vnd.ms-excel' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `操作日志_${dayjs().format('YYYYMMDD')}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error) {
      console.error('导出失败');
    }
  };

  return (
    <PageContainer breadcrumbRender={() => null}>
      <ProTable<LogInfo>
        headerTitle="操作日志"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="export"
            icon={<DownloadOutlined />}
            onClick={handleExport}
          >
            导出Excel
          </Button>,
        ]}
        request={async (params) => {
          const res = await getLogList(params as LogListParams);
          return { data: res.list, success: true, total: res.total };
        }}
        columns={columns}
      />
      <div style={{ marginTop: 16, color: '#999', fontSize: 12 }}>
        注：日志保留30天，超过自动清理
      </div>
    </PageContainer>
  );
};

export default LogList;
