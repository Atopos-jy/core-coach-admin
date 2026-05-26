import dayjs from 'dayjs';
import * as XLSX from 'xlsx';

/**
 * 导出数据为 Excel 文件
 * @param data 原始数据数组
 * @param columns 列配置 [{ label: '表头名', key: '数据字段名' }]
 * @param sheetName 工作表名称
 * @param filename 导出文件名（不含扩展名）
 */
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  columns: { label: string; key: keyof T }[],
  sheetName = 'Sheet1',
  filename = 'export',
) {
  const exportData = data.map((item) =>
    columns.reduce((row, col) => {
      row[col.label] = item[col.key];
      return row;
    }, {} as Record<string, any>),
  );

  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);

  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([wbout], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}_${dayjs().format('YYYYMMDD')}.xlsx`;
  a.click();
  URL.revokeObjectURL(url);
}
