import { formatRequestData } from '@/constants/logFieldMap';
import { getLogList } from '@/services/log';
import type { LogInfo } from '@/types';
import { exportToExcel } from '@/utils';
import { DownloadOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import { Button, Space, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';

const LogList: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const tableDataRef = useRef<LogInfo[]>([]);
  const [selectedRows, setSelectedRows] = useState<LogInfo[]>([]);

  const columns: ProColumns<LogInfo>[] = [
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
      title: '变更详情',
      dataIndex: 'request_data',
      width: 250,
      search: false,
      ellipsis: true,
      render: (_, record) =>
        formatRequestData(record.request_data, record.resource_type) || '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      search: false,
      render: (_, record) => (
        <Tag color={record.status === 'success' ? 'green' : 'red'}>
          {record.status === 'success' ? '成功' : '失败'}
        </Tag>
      ),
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
      title: '操作时间',
      dataIndex: 'created_at',
      key: 'date',
      width: 180,
      valueType: 'date',
      fieldProps: { placeholder: '选择日期' },
      render: (_, record) =>
        dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss'),
    },
  ];

  const logExportColumns = [
    { label: '操作时间', key: 'created_at' as const },
    { label: '操作者', key: 'operator_name' as const },
    { label: '操作动作', key: 'action' as const },
    { label: '请求方法', key: 'method' as const },
    { label: '请求路径', key: 'path' as const },
    { label: '资源类型', key: 'resource_type' as const },
    { label: '操作对象ID', key: 'resource_id' as const },
    { label: 'IP地址', key: 'ip' as const },
    { label: '状态', key: 'status' as const },
  ];

  const handleExport = (rows?: LogInfo[]) => {
    const data = rows && rows.length > 0 ? rows : tableDataRef.current;
    exportToExcel(data, logExportColumns, '操作日志', '操作日志');
    message.success('导出成功');
  };

  const fetchData = async (params: any) => {
    const res = await getLogList({
      page: params.current,
      page_size: params.pageSize,
      action: params.action,
      operator_name: params.operator_name,
      resource_type: params.resource_type,
      date: params.date,
    });
    tableDataRef.current = res.list;
    return { data: res.list, success: true, total: res.total };
  };

  return (
    <PageContainer breadcrumbRender={() => null}>
      <ProTable<LogInfo>
        headerTitle="操作日志"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        rowSelection={{
          selectedRowKeys: selectedRows.map((r) => r.id),
          onChange: (_, rows) => setSelectedRows(rows),
        }}
        tableAlertRender={({ selectedRowKeys }) =>
          selectedRowKeys.length > 0 ? (
            <span>已选 {selectedRowKeys.length} 条</span>
          ) : null
        }
        tableAlertOptionRender={({ selectedRowKeys, onCleanSelected }) =>
          selectedRowKeys.length > 0 ? (
            <Space>
              {access.hasPermission('admin:log:export') && (
                <Button
                  size="small"
                  onClick={() => {
                    handleExport(selectedRows);
                    onCleanSelected();
                  }}
                >
                  导出选中
                </Button>
              )}
              <Button size="small" onClick={onCleanSelected}>
                取消选择
              </Button>
            </Space>
          ) : null
        }
        toolBarRender={() => [
          access.hasPermission('admin:log:export') && (
            <Button
              key="export"
              icon={<DownloadOutlined />}
              onClick={() => handleExport()}
            >
              导出Excel
            </Button>
          ),
        ]}
        request={fetchData}
        columns={columns}
      />
      <div style={{ marginTop: 16, color: '#999', fontSize: 12 }}>
        注：日志保留30天，超过自动清理
      </div>
    </PageContainer>
  );
};

export default LogList;
