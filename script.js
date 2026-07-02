const rows = [
  ['۱', '۱۰۰۱', 'چاپ کارت ویزیت\nلمینت مات دورو', '۴۰۰۰', 'عدد', '۲۸۰,۰۰۰', '۱,۱۲۰,۰۰۰,۰۰۰', '۰', '۱,۱۲۰,۰۰۰,۰۰۰', '۱۱۲,۰۰۰', '۰'],
  ['۲', '۲۰۰۱', 'چاپ تراکت A5\n۱۳۵ گرم - دورو ۴ رنگ', '۲۰۰۰', 'عدد', '۳۲۰,۰۰۰', '۶۴۰,۰۰۰,۰۰۰', '۲۰,۰۰۰,۰۰۰', '۶۲۰,۰۰۰,۰۰۰', '۶۲,۰۰۰', '۰'],
  ['۳', '۳۰۰۱', 'چاپ بروشور A4\nکاغذ گلاسه ۱۵۰ گرم', '۵۰۰', 'عدد', '۲,۸۵۰,۰۰۰', '۱,۴۰۰,۰۰۰,۰۰۰', '۵۰,۰۰۰,۰۰۰', '۱,۳۵۰,۰۰۰,۰۰۰', '۱,۳۵۰,۰۰۰', '۰'],
  ['۴', '۴۰۰۱', 'سلفون مات دورو', '۱۰۰۰', 'عدد', '۱۵۰,۰۰۰', '۱۵۰,۰۰۰,۰۰۰', '۰', '۱۵۰,۰۰۰,۰۰۰', '۱۵۰,۰۰۰', '۰'],
];

const body = document.getElementById('itemsBody');
const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toPersianDigits(number) {
  return String(number).replace(/\d/g, (digit) => persianDigits[digit]);
}

function makeRow(data, index) {
  const tr = document.createElement('tr');
  const cells = [
    data[0] || toPersianDigits(index + 1), data[1] || '', data[2] || '', data[3] || '', data[4] || 'عدد', data[5] || '', data[6] || '', data[7] || '', data[8] || '', data[9] || '', data[10] || '۰',
  ];

  tr.innerHTML = cells.map((value, cellIndex) => {
    if (cellIndex === 2) return `<td class="desc">${value.replace(/\n/g, '<br>')}</td>`;
    if (cellIndex === 4) return `<td><select><option selected>${value}</option><option>کیلوگرم</option><option>متر</option></select></td>`;
    return `<td><input value="${value}" /></td>`;
  }).join('') + '<td><div class="ops"><button class="icon-btn delete" type="button" title="حذف">♲</button><button class="icon-btn" type="button" title="جابه‌جایی">≡</button></div></td>';

  tr.querySelector('.delete').addEventListener('click', () => tr.remove());
  return tr;
}

function renderRows() {
  body.innerHTML = '';
  rows.forEach((row, index) => body.appendChild(makeRow(row, index)));
}

document.getElementById('addRow').addEventListener('click', () => {
  body.appendChild(makeRow(['', '', 'شرح خدمت جدید', '', 'عدد', '', '', '', '', '', ''], body.children.length));
});

document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('pdfBtn').addEventListener('click', () => window.print());
document.getElementById('resetBtn').addEventListener('click', () => window.location.reload());

renderRows();
