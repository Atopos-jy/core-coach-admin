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
      title: '操作时间',
      dataIndex: 'created_at',
      key: 'date',
      width: 180,
      valueType: 'date',
      fieldProps: { placeholder: '选择日期' },
    },
    {
      title: '操作者',
      dataIndex: 'operator_name',
      width: 120,
    },
    {
      title: '操作动作',
      dataIndex: 'action',
      width: 150,
    },
    {
      title: '请求方法',
      dataIndex: 'method',
      width: 100,
      search: false,
    },
    {
      title: '请求路径',
      dataIndex: 'path',
      width: 250,
      ellipsis: true,
      search: false,
    },
    {
      title: '资源类型',
      dataIndex: 'resource_type',
      width: 100,
    },
    {
      title: '操作对象id',
      dataIndex: 'resource_id',
      width: 100,
      search: false,
    },
    {
      title: 'IP地址',
      dataIndex: 'ip',
      width: 130,
      search: false,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      search: false,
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
          const res = await getLogList({
            page: params.current,
            page_size: params.pageSize,
            action: params.action,
            operator_name: params.operator_name,
            resource_type: params.resource_type,
            date: params.date,
          });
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
