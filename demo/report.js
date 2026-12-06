import ExcelJS from 'exceljs';

const transactions = [
  ['T01', '11월 2일', '00041', 30000, 0],
  ['T02', '11월 3일', '00042', 20000, 0],
  ['T03', '11월 5일', '00038', 0, 5000],
];

export function report(filter) {
  const rows = transactions
    .filter(row => filter === 'all' || row[4] > 0)
    .map(row => [...row, row[3] - row[4]]);
  const totals = [3, 4, 5].map(col => rows.reduce((sum, row) => sum + row[col], 0));
  return { rows, totals };
}

export function workbook({ rows, totals }) {
  const book = new ExcelJS.Workbook();
  const sheet = book.addWorksheet('11월 정산');
  sheet.addRow(['거래 ID', '발생일', '주문 번호', '결제액', '환불액', '순액']);
  for (const values of rows) {
    const row = sheet.addRow(values);
    row.getCell(6).value = { formula: `D${row.number}-E${row.number}`, result: values[5] };
  }
  const last = sheet.rowCount;
  const total = sheet.addRow(['합계']);
  ['D','E','F'].forEach((col, i) => {
    total.getCell(col).value = { formula: `SUM(${col}2:${col}${last})`, result: totals[i] };
    sheet.getColumn(col).numFmt = '#,##0;[Red]-#,##0;0';
  });
  for (const column of sheet.columns) column.width = 17;
  for (const row of [sheet.getRow(1), total]) {
    row.height = 24;
    row.eachCell(cell => {
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF216148' } };
    });
  }
  return book;
}
