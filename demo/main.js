import { report, workbook } from './report.js';

const format = value => typeof value === 'number' ? value.toLocaleString('ko-KR') : value;
const download = document.querySelector('#download');
let filter = 'all';

function tableRow(values) {
  const row = document.createElement('tr');
  for (const value of values) {
    const cell = row.insertCell();
    cell.textContent = format(value);
    if (value < 0) cell.className = 'negative';
  }
  return row;
}

function render() {
  const { rows, totals } = report(filter);
  document.querySelector('tbody').replaceChildren(...rows.map(tableRow));
  document.querySelector('tfoot').replaceChildren(tableRow(['합계', '', '', ...totals]));
  document.querySelector('#count').textContent = rows.length + '건 조회';
  ['paid', 'refunded', 'net'].forEach((id, i) => {
    document.getElementById(id).textContent = format(totals[i]) + '원';
  });
  for (const button of document.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
}

for (const button of document.querySelectorAll('[data-filter]')) {
  button.onclick = () => { filter = button.dataset.filter; render(); };
}

download.onclick = async () => {
  const label = filter === 'all' ? '전체' : '환불';
  download.disabled = true;
  try {
    const bytes = await workbook(report(filter)).xlsx.writeBuffer();
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = '11월-정산-' + label + '.xlsx';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    document.querySelector('#notice').textContent = link.download + ' 다운로드를 시작했습니다.';
  } catch {
    document.querySelector('#notice').textContent = '파일을 만들지 못했습니다. 다시 시도해 주세요.';
  } finally { download.disabled = false; }
};
render();
