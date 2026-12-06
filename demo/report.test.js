import test from 'node:test';
import assert from 'node:assert/strict';
import ExcelJS from 'exceljs';
import { report, workbook } from './report.js';

for (const [filter, count, net] of [['all', 3, 45000], ['refund', 1, -5000]]) {
  test(filter + ' 내보내기', async () => {
    const result = report(filter);
    const read = new ExcelJS.Workbook();
    await read.xlsx.load(await workbook(result).xlsx.writeBuffer());
    const sheet = read.worksheets[0];
    assert.equal(sheet.rowCount, count + 2);
    assert.equal(sheet.getCell('F' + sheet.rowCount).result, net);
    assert.equal(sheet.getCell('C' + (count + 1)).value, '00038');
    assert.equal(sheet.getCell('F2').formula, 'D2-E2');
  });
}
