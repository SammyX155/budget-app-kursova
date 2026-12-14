// сторінки: формат сум і вивід розрахунків

const monthNames = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
const monthNamesGen = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const dayNames = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П\'ятниця', 'Субота'];

// 14830 -> '14 830'
function groupThousands(numStr) {
  let result = '';
  for (let i = 0; i < numStr.length; i++) {
    const fromEnd = numStr.length - i;
    result += numStr[i];
    if (fromEnd > 1 && fromEnd % 3 === 1) {
      result += '\u00A0';
    }
  }
  return result;
}

// копійки -> рядок суми, без 'грн'
function formatMoney(kopecks, showPlus) {
  let sign = '';
  if (kopecks < 0) {
    sign = '−';
  } else if (showPlus) {
    sign = '+';
  }
  const abs = Math.abs(kopecks);
  const hrn = Math.floor(abs / 100);
  const kop = abs % 100;
  let result = sign + groupThousands(String(hrn));
  if (kop !== 0) {
    result += ',' + String(kop).padStart(2, '0');
  }
  return result;
}

// щоб текст користувача не став html
function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// svg-іконка (lucide)
function iconSvg(paths, size) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    paths + '</svg>';
}

// іконки категорій
const categoryIcons = {
  housing: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  food: '<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',
  cafe: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  transport: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  fun: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  health: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  salary: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  sidejob: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
};

// якщо категорії немає
const fallbackIcon = '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01"/><path d="M12 12v4"/>';

// кружок з іконкою категорії
// невідомий id у style не пускаємо
function catIco(categoryId, size) {
  const id = categoryIcons[categoryId] ? categoryId : 'unknown';
  const icon = categoryIcons[id] || fallbackIcon;
  return '<span class="cat-ico" style="--c: var(--c-' + id + ', var(--text-2)); --c-bg: var(--c-' + id + '-bg, var(--surface-2))">' +
    iconSvg(icon, size) + '</span>';
}

function categoryName(categoryId) {
  for (const category of categories) {
    if (category.id === categoryId) {
      return category.name;
    }
  }
  return categoryId;
}

// поточний місяць, напр. '2026-12'
function currentMonthKey() {
  return settings.today.slice(0, 7);
}

// перевірка формату 'YYYY-MM'
function isMonthKey(str) {
  if (typeof str !== 'string' || str.length !== 7 || str.charAt(4) !== '-') {
    return false;
  }
  const digits = str.slice(0, 4) + str.slice(5, 7);
  for (const ch of digits) {
    if (ch < '0' || ch > '9') {
      return false;
    }
  }
  const mon = Number(str.slice(5, 7));
  return mon >= 1 && mon <= 12;
}

// місяць з ?month=, інакше поточний
function selectedMonth() {
  const cur = currentMonthKey();
  const param = new URLSearchParams(window.location.search).get('month');
  if (param && isMonthKey(param) && param >= settings.firstMonth && param <= cur) {
    return param;
  }
  return cur;
}

// рік, номер місяця, кількість днів
function monthInfo(monthKey) {
  const year = Number(monthKey.slice(0, 4));
  const monthNum = Number(monthKey.slice(5, 7));
  const daysInMonth = new Date(year, monthNum, 0).getDate();
  return { month: monthKey, year: year, monthNum: monthNum, daysInMonth: daysInMonth };
}

function todayDay() {
  return Number(settings.today.slice(8, 10));
}

function isCurrentMonth(month) {
  return month === currentMonthKey();
}

// для минулого місяця позначка 100 %
function paceForMonth(month) {
  if (isCurrentMonth(month)) {
    return paceMarker(settings.today);
  }
  return 100;
}

// для минулого місяця позначки на графіку немає
function chartDayForMonth(month) {
  if (isCurrentMonth(month)) {
    return todayDay();
  }
  return 0;
}

function carryoverFor(month) {
  return carryoverForMonth(allOperations(), month, settings.carryoverRule, settings.firstCarryover, settings.firstMonth);
}

// 'Листопад 2026'
function monthLabel(month) {
  const info = monthInfo(month);
  return monthNames[info.monthNum - 1] + ' ' + info.year;
}

// перемикач ‹ місяць ›
function monthSwitchHtml(month) {
  const prev = prevMonth(month);
  const next = nextMonth(month);
  let html = '<div class="month-switch">';
  if (month > settings.firstMonth) {
    html += '<a class="ms-btn" href="?month=' + prev + '" aria-label="Попередній місяць">‹</a>';
  } else {
    html += '<span class="ms-btn off" aria-hidden="true">‹</span>';
  }
  html += '<span class="ms-label">' + escapeHtml(monthLabel(month)) + '</span>';
  if (month < currentMonthKey()) {
    html += '<a class="ms-btn" href="?month=' + next + '" aria-label="Наступний місяць">›</a>';
  } else {
    html += '<span class="ms-btn off" aria-hidden="true">›</span>';
  }
  return html + '</div>';
}

function showMonthSwitch(month) {
  const box = document.getElementById('month-switch');
  if (box) {
    box.innerHTML = monthSwitchHtml(month);
  }
}

// демо-операції + збережені, без видалених
function allOperations() {
  const saved = loadSaved();
  const replaced = {};
  const removed = {};
  for (const op of saved.operations) {
    replaced[op.id] = true;
  }
  for (const id of saved.deleted) {
    removed[id] = true;
  }
  const demo = [];
  for (const op of operations) {
    if (!replaced[op.id] && !removed[op.id]) {
      demo.push(op);
    }
  }
  return demo.concat(saved.operations);
}

function findOperation(id) {
  for (const op of allOperations()) {
    if (op.id === id) {
      return op;
    }
  }
  return null;
}

// ліміти з урахуванням змінених
function allLimitsEffective() {
  const saved = loadSaved().limits;
  const result = [];
  for (const lim of limits) {
    let amount = lim.amount;
    for (const s of saved) {
      if (s.categoryId === lim.categoryId && s.month === lim.month) {
        amount = s.amount;
      }
    }
    result.push({ categoryId: lim.categoryId, month: lim.month, amount: amount });
  }
  return result;
}

function effectiveLimits(month) {
  const result = [];
  for (const lim of allLimitsEffective()) {
    if (lim.month === month) {
      result.push(lim);
    }
  }
  return result;
}

// 1 операція, 2 операції, 5 операцій
function pluralOps(n) {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) {
    return 'операція';
  }
  if (d >= 2 && d <= 4 && (h < 10 || h >= 20)) {
    return 'операції';
  }
  return 'операцій';
}

function hasExpenses(amounts) {
  for (const a of amounts) {
    if (a > 0) {
      return true;
    }
  }
  return false;
}

// графік витрат по днях (svg)
function dayChartSvg(amounts, todayDayNum) {
  const days = amounts.length;
  let maxAmount = 0;
  for (const a of amounts) {
    if (a > maxAmount) {
      maxAmount = a;
    }
  }
  // крок сітки кратний 1000 грн
  const step = Math.max(100000, Math.ceil(maxAmount / 4 / 100000) * 100000);
  const max = step * 4;
  const left = 40;
  const right = 632;
  const top = 12;
  const bottom = 168;
  const plotH = bottom - top;
  const slot = (right - left) / days;
  const barW = slot * 0.62;
  let parts = '';
  for (let i = 0; i <= 4; i++) {
    const f = i / 4;
    const y = (bottom - f * plotH).toFixed(1);
    parts += '<line x1="' + left + '" y1="' + y + '" x2="' + right + '" y2="' + y + '" stroke="var(--line)" stroke-width="1"/>';
    parts += '<text x="34" y="' + (Number(y) + 3).toFixed(1) + '" text-anchor="end" font-size="10" fill="var(--text-3)">' + formatMoney(Math.round(max * f)) + '\u00A0грн</text>';
  }
  for (let i = 0; i < days; i++) {
    const h = max > 0 ? amounts[i] / max * plotH : 0;
    const x = (left + slot * i + (slot - barW) / 2).toFixed(1);
    const y = (bottom - h).toFixed(1);
    const fill = (i + 1) === todayDayNum ? '#22d3ee' : 'rgba(34,211,238,0.38)';
    parts += '<rect x="' + x + '" y="' + y + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2" fill="' + fill + '"/>';
  }
  // номери днів і позначка сьогодні
  for (const d of [1, 5, 10, 15, 20, 25, 30]) {
    if (d <= days) {
      const x = (left + slot * (d - 1) + slot / 2).toFixed(1);
      parts += '<text x="' + x + '" y="184" text-anchor="middle" font-size="10" fill="var(--text-3)">' + d + '</text>';
    }
  }
  if (todayDayNum >= 1 && todayDayNum <= days) {
    const x = (left + slot * (todayDayNum - 1) + slot / 2).toFixed(1);
    parts += '<text x="' + x + '" y="10" text-anchor="middle" font-size="10" fill="var(--accent)">сьогодні</text>';
  }
  return '<svg viewBox="0 0 640 190" role="img" aria-label="Витрати по днях місяця" xmlns="http://www.w3.org/2000/svg">' + parts + '</svg>';
}

// стовпці доходів і витрат по місяцях (svg)
function barsSvg(monthsData) {
  const left = 44;
  const right = 632;
  const top = 26;
  const bottom = 176;
  const plotH = bottom - top;
  let maxAmount = 0;
  for (const m of monthsData) {
    if (m.income > maxAmount) {
      maxAmount = m.income;
    }
    if (m.expense > maxAmount) {
      maxAmount = m.expense;
    }
  }
  const step = Math.max(100000, Math.ceil(maxAmount / 4 / 100000) * 100000);
  const max = step * 4;
  const groupW = (right - left) / monthsData.length;
  const barW = Math.min(56, groupW * 0.28);
  let parts = '';
  for (let i = 0; i <= 4; i++) {
    const f = i / 4;
    const y = (bottom - f * plotH).toFixed(1);
    parts += '<line x1="' + left + '" y1="' + y + '" x2="' + right + '" y2="' + y + '" stroke="var(--line)" stroke-width="1"/>';
    parts += '<text x="38" y="' + (Number(y) + 3).toFixed(1) + '" text-anchor="end" font-size="10" fill="var(--text-3)">' + formatMoney(Math.round(max * f)) + '</text>';
  }
  for (let gi = 0; gi < monthsData.length; gi++) {
    const m = monthsData[gi];
    const cx = left + groupW * gi + groupW / 2;
    const hInc = max > 0 ? m.income / max * plotH : 0;
    const hExp = max > 0 ? m.expense / max * plotH : 0;
    const xInc = (cx - barW - 3).toFixed(1);
    const xExp = (cx + 3).toFixed(1);
    const w = barW.toFixed(1);
    parts += '<rect x="' + xInc + '" y="' + (bottom - hInc).toFixed(1) + '" width="' + w +
      '" height="' + hInc.toFixed(1) + '" rx="3" fill="var(--income)"/>';
    parts += '<rect x="' + xExp + '" y="' + (bottom - hExp).toFixed(1) + '" width="' + w +
      '" height="' + hExp.toFixed(1) + '" rx="3" fill="var(--danger)"/>';
    // суми над стовпцями
    parts += '<text x="' + (cx - barW / 2 - 3).toFixed(1) + '" y="' + (bottom - hInc - 6).toFixed(1) +
      '" text-anchor="middle" font-size="10" fill="var(--income)">' + formatMoney(m.income) + '</text>';
    parts += '<text x="' + (cx + barW / 2 + 3).toFixed(1) + '" y="' + (bottom - hExp - 6).toFixed(1) +
      '" text-anchor="middle" font-size="10" fill="var(--danger-text)">' + formatMoney(m.expense) + '</text>';
    parts += '<text x="' + cx.toFixed(1) + '" y="194" text-anchor="middle" font-size="11" fill="var(--text-2)">' + escapeHtml(m.label) + '</text>';
  }
  // легенда
  parts += '<rect x="' + (right - 150) + '" y="6" width="10" height="10" rx="2" fill="var(--income)"/>';
  parts += '<text x="' + (right - 136) + '" y="15" font-size="11" fill="var(--text-2)">доходи</text>';
  parts += '<rect x="' + (right - 82) + '" y="6" width="10" height="10" rx="2" fill="var(--danger)"/>';
  parts += '<text x="' + (right - 68) + '" y="15" font-size="11" fill="var(--text-2)">витрати</text>';
  return '<svg viewBox="0 0 640 200" role="img" aria-label="Доходи і витрати за місяці" xmlns="http://www.w3.org/2000/svg">' + parts + '</svg>';
}

// кругова діаграма через stroke-dasharray
function donutSvg(rows, total) {
  const r = 80;
  const c = 2 * Math.PI * r;
  let offset = 0;
  let parts = '';
  for (const row of rows) {
    const frac = total > 0 ? row.fact / total : 0;
    // невеликий зазор між шматками
    const len = Math.max(frac * c - 1.5, 0);
    parts += '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="var(--c-' + row.id + ', var(--text-3))" stroke-width="26"' +
      ' stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 100 100)"/>';
    offset += frac * c;
  }
  parts += '<text x="100" y="97" text-anchor="middle" class="donut-total">' + escapeHtml(formatMoney(-total)) + '\u00A0грн</text>';
  parts += '<text x="100" y="117" text-anchor="middle" class="donut-label">витрати</text>';
  return '<svg viewBox="0 0 200 200" role="img" aria-label="Кругова діаграма витрат за категоріями" xmlns="http://www.w3.org/2000/svg">' + parts + '</svg>';
}

// заглушка, коли даних немає
function emptyHtml(text) {
  const inbox = '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>';
  return '<div class="empty"><span class="empty-ico">' + iconSvg(inbox, 28) + '</span><span>' + escapeHtml(text) + '</span></div>';
}

// рядок ліміту зі смугою
function limitRowHtml(lim, fact, pace) {
  const usage = limitUsage(fact, lim.amount);
  const state = limitState(usage);
  let cls = '';
  let chip = '<span class="state-chip">норма</span>';
  if (state === 'warning') {
    cls = ' warn';
    chip = '<span class="state-chip warn">увага</span>';
  } else if (state === 'over') {
    cls = ' over';
    chip = '<span class="state-chip over">перевищено +' + formatMoney(fact - lim.amount, false) + '\u00A0грн</span>';
  }
  return '<div class="limit' + cls + '">' +
    '<div class="limit-head"><span class="limit-cat">' + catIco(lim.categoryId, 18) + '<span>' + escapeHtml(categoryName(lim.categoryId)) + '</span></span>' + chip + '</div>' +
    '<div class="limit-fact"><b>' + formatMoney(fact) + '\u00A0грн</b> / ' + formatMoney(lim.amount) + '\u00A0грн · ' + Math.round(usage) + ' %</div>' +
    '<div class="bar"><div class="bar-fill" style="width: ' + Math.min(usage, 100) + '%"></div><span class="today-mark" style="left: ' + pace + '%"></span></div>' +
    '</div>';
}

// рядок операції, клік відкриває редагування
function opRowHtml(op) {
  const isIncome = op.type === 'income';
  return '<a class="op" href="new.html?id=' + op.id + '">' + catIco(op.categoryId, 18) +
    '<span class="op-info"><span class="op-cat">' + escapeHtml(categoryName(op.categoryId)) + '</span>' +
    '<span class="op-comment">' + escapeHtml(op.comment || '—') + '</span></span>' +
    '<span class="op-sum' + (isIncome ? ' plus' : '') + '">' + formatMoney(isIncome ? op.amount : -op.amount, isIncome) + '\u00A0грн</span></a>';
}

// доходи, витрати, заощадження, залишок
function summaryHtml(totals, balanceValue) {
  const savings = savingsRate(totals.income, totals.expense);
  let savingsText = '—';
  let savingsNote = '';
  if (savings !== null) {
    savingsText = formatMoney(totals.income - totals.expense) + '\u00A0грн';
    savingsNote = ' · ' + savings.toFixed(1).replace('.', ',') + ' %';
  }
  return '<div class="sum-row"><span>Доходи</span><b class="text-income">' + formatMoney(totals.income, true) + '\u00A0грн</b></div>' +
    '<div class="sum-row"><span>Витрати</span><b>' + formatMoney(-totals.expense, false) + '\u00A0грн</b></div>' +
    '<div class="sum-row"><span>Заощадження</span><b>' + savingsText + savingsNote + '</b></div>' +
    '<div class="sum-row total-row"><span>Залишок</span><b class="text-income">' + formatMoney(balanceValue, true) + '\u00A0грн</b></div>';
}

// категорії витрат за спаданням суми
function expenseRows(totals) {
  const rows = [];
  for (const category of categories) {
    if (category.kind === 'expense') {
      const fact = totals.byCategory[category.id] || 0;
      if (fact > 0) {
        rows.push({ id: category.id, name: category.name, fact: fact });
      }
    }
  }
  rows.sort(function (a, b) {
    return b.fact - a.fact;
  });
  return rows;
}

// три найбільші категорії витрат
function topCatsHtml(rows, total) {
  let html = '';
  for (const row of rows.slice(0, 3)) {
    const pct = Math.round(row.fact * 100 / total);
    html += '<div class="cat-row">' + catIco(row.id, 16) +
      '<span class="cat-name">' + escapeHtml(row.name) + '</span>' +
      '<span class="cat-pct">' + pct + ' %</span>' +
      '<span class="cat-sum">' + formatMoney(row.fact) + '\u00A0грн</span></div>';
  }
  return html;
}

// рядок легенди звіту зі зміною до минулого місяця
function reportRowHtml(row, total, delta) {
  const pct = row.fact * 100 / total;
  let deltaHtml = '<span class="cat-delta">—</span>';
  if (delta !== null) {
    let arrow = '→';
    let cls = '';
    if (delta > 0) {
      arrow = '↑';
      cls = ' up';
    } else if (delta < 0) {
      arrow = '↓';
      cls = ' down';
    }
    const sign = delta > 0 ? '+' : '';
    deltaHtml = '<span class="cat-delta' + cls + '">' + arrow + ' ' + sign + delta.toFixed(1).replace('.', ',') + ' %</span>';
  }
  return '<div class="cat-row">' + catIco(row.id, 16) +
    '<span class="cat-name">' + escapeHtml(row.name) + '</span>' +
    '<span class="cat-pct">' + pct.toFixed(1).replace('.', ',') + ' %</span>' +
    deltaHtml +
    '<span class="cat-sum">' + formatMoney(row.fact) + '\u00A0грн</span></div>';
}

// сторінка Місяць
function renderMonth() {
  const month = selectedMonth();
  const info = monthInfo(month);
  const isCurrent = isCurrentMonth(month);
  const day = todayDay();
  const pace = paceForMonth(month);
  const ops = allOperations();
  const totals = monthTotals(ops, month);
  const carry = carryoverFor(month);
  const balanceValue = balance(carry, totals.income, totals.expense);
  const savings = savingsRate(totals.income, totals.expense);

  showMonthSwitch(month);
  document.getElementById('month-sub').textContent = isCurrent
    ? monthLabel(month) + ' · сьогодні ' + day + ' ' + monthNamesGen[info.monthNum - 1]
    : monthLabel(month) + ' · місяць завершено';
  document.getElementById('balance').textContent = formatMoney(balanceValue, true) + '\u00A0грн';
  const prev = prevMonth(month);
  document.getElementById('balance-sub').textContent = 'перенесено з ' + monthNamesGen[Number(prev.slice(5, 7)) - 1] + ': ' + formatMoney(carry, true) + '\u00A0грн';
  document.getElementById('income').textContent = formatMoney(totals.income, true) + '\u00A0грн';
  document.getElementById('expense').textContent = formatMoney(-totals.expense, false) + '\u00A0грн';
  document.getElementById('savings').textContent = savings === null ? '—' : formatMoney(totals.income - totals.expense) + '\u00A0грн';
  document.getElementById('savings-note').textContent = savings === null ? '—' : savings.toFixed(1).replace('.', ',') + ' % доходу';
  document.getElementById('limits-today').textContent = isCurrent
    ? 'сьогодні ' + day + ' / ' + info.daysInMonth
    : 'місяць завершено, позначка 100 %';
  document.getElementById('chart-sub').textContent = monthNamesGen[info.monthNum - 1] + ' ' + info.year + ', грн за день';

  // статистика
  const dayCount = isCurrent ? day : info.daysInMonth;
  document.getElementById('stat-avg').textContent = formatMoney(Math.round(avgDailyExpense(totals.expense, dayCount))) + '\u00A0грн';
  const forecastRow = document.getElementById('forecast-row');
  const forecastNote = document.getElementById('stat-note');
  if (isCurrent) {
    const forecast = forecastExpense(totals.expense, day, info.daysInMonth);
    let limitsSum = 0;
    for (const lim of effectiveLimits(month)) {
      limitsSum += lim.amount;
    }
    document.getElementById('stat-forecast').textContent = formatMoney(Math.round(forecast)) + '\u00A0грн';
    forecastRow.style.display = '';
    const limitsText = formatMoney(limitsSum) + '\u00A0грн';
    if (forecast <= limitsSum) {
      forecastNote.textContent = 'вкладаємось у суму лімітів ' + limitsText;
    } else {
      const over = formatMoney(Math.round(forecast) - limitsSum) + '\u00A0грн';
      forecastNote.textContent = 'не вкладаємось у суму лімітів ' + limitsText + ', перевищимо на ' + over;
    }
  } else {
    forecastRow.style.display = 'none';
    forecastNote.textContent = 'прогноз рахуємо лише для поточного місяця';
  }

  // графік
  const amounts = expensesByDay(ops, month);
  document.getElementById('chart').innerHTML = hasExpenses(amounts)
    ? dayChartSvg(amounts, chartDayForMonth(month))
    : emptyHtml('Витрат у цьому місяці ще немає');

  // ліміти і попередження
  const list = document.getElementById('limits-list');
  const alerts = document.getElementById('alerts');
  list.innerHTML = '';
  alerts.innerHTML = '';
  const eff = effectiveLimits(month);
  if (eff.length === 0) {
    list.innerHTML = emptyHtml('Лімітів у цьому місяці немає');
  }
  const alertIcon = '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>';
  for (const lim of eff) {
    const fact = totals.byCategory[lim.categoryId] || 0;
    list.insertAdjacentHTML('beforeend', limitRowHtml(lim, fact, pace));
    if (limitState(limitUsage(fact, lim.amount)) === 'over') {
      alerts.insertAdjacentHTML('beforeend',
        '<div class="alert-card"><span class="alert-ico">' + iconSvg(alertIcon, 20) + '</span><span>Ліміт перевищено: ' +
        escapeHtml(categoryName(lim.categoryId)) + ' (+' + formatMoney(fact - lim.amount, false) + '\u00A0грн)</span></div>');
    }
  }

  // останні 5 операцій
  const recent = [];
  for (const op of ops) {
    if (op.date.startsWith(month)) {
      recent.push(op);
    }
  }
  recent.sort(function (a, b) {
    if (a.date !== b.date) {
      return a.date < b.date ? 1 : -1;
    }
    return b.id - a.id;
  });
  const recentBox = document.getElementById('recent-ops');
  if (recent.length === 0) {
    recentBox.innerHTML = emptyHtml('Операцій у цьому місяці ще немає');
  } else {
    let html = '';
    for (const op of recent.slice(0, 5)) {
      html += opRowHtml(op);
    }
    recentBox.innerHTML = html;
  }
}

// кнопки категорій у формі
function fillCategories(type, selectedId) {
  const grid = document.getElementById('category-grid');
  const input = document.getElementById('op-category');
  grid.innerHTML = '';
  let first = '';
  for (const category of categories) {
    if (category.kind === type) {
      if (first === '') {
        first = category.id;
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pick';
      btn.dataset.category = category.id;
      btn.innerHTML = catIco(category.id, 18) + '<span>' + escapeHtml(category.name) + '</span>';
      btn.addEventListener('click', function () {
        input.value = category.id;
        for (const b of grid.querySelectorAll('.cat-pick')) {
          b.classList.toggle('active', b === btn);
        }
      });
      grid.appendChild(btn);
    }
  }
  input.value = selectedId || first;
  for (const b of grid.querySelectorAll('.cat-pick')) {
    b.classList.toggle('active', b.dataset.category === input.value);
  }
}

function showError(field, message) {
  document.getElementById('err-' + field).textContent = message || '';
}

function clearErrors() {
  showError('amount', '');
  showError('category', '');
  showError('date', '');
}

// форма: нова операція або редагування (?id=)
function initNewForm() {
  const form = document.getElementById('new-form');
  const curMonth = currentMonthKey();
  let currentType = 'expense';

  const idParam = new URLSearchParams(window.location.search).get('id');
  let editing = null;
  if (idParam !== null && Number.isInteger(Number(idParam))) {
    editing = findOperation(Number(idParam));
  }
  const month = editing ? editing.date.slice(0, 7) : curMonth;
  const info = monthInfo(month);

  if (editing) {
    document.querySelector('.screen-title').textContent = 'Редагування операції';
    document.getElementById('new-sub').textContent = monthLabel(month) + ' · операція №' + editing.id;
    currentType = editing.type;
    for (const b of document.querySelectorAll('.type-btn')) {
      b.classList.toggle('active', b.dataset.type === currentType);
    }
    fillCategories(currentType, editing.categoryId);
    document.getElementById('op-amount').value = (editing.amount / 100).toFixed(2).replace('.', ',');
    document.getElementById('op-date').value = editing.date;
    document.getElementById('op-comment').value = editing.comment || '';
    document.getElementById('btn-delete').hidden = false;
  } else {
    document.getElementById('new-sub').textContent = monthLabel(month);
    fillCategories(currentType);
    document.getElementById('op-date').value = settings.today;
  }

  for (const btn of document.querySelectorAll('.type-btn')) {
    btn.addEventListener('click', function () {
      currentType = btn.dataset.type;
      for (const b of document.querySelectorAll('.type-btn')) {
        b.classList.toggle('active', b === btn);
      }
      fillCategories(currentType);
      clearErrors();
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearErrors();
    const data = {
      type: currentType,
      amount: document.getElementById('op-amount').value,
      categoryId: document.getElementById('op-category').value,
      date: document.getElementById('op-date').value,
      comment: document.getElementById('op-comment').value,
    };
    const result = validateOperation(data, categories, month);
    if (!result.ok) {
      if (result.errors.amount) {
        showError('amount', result.errors.amount);
      }
      if (result.errors.category) {
        showError('category', result.errors.category);
      }
      if (result.errors.date) {
        showError('date', result.errors.date);
      }
      return;
    }
    const saved = loadSaved();
    const operation = result.operation;
    if (editing) {
      // старий запис замінюємо
      operation.id = editing.id;
      saved.operations = saved.operations.filter(function (op) {
        return op.id !== editing.id;
      });
      saved.deleted = saved.deleted.filter(function (id) {
        return id !== editing.id;
      });
    } else {
      let maxId = 0;
      for (const op of allOperations()) {
        if (op.id > maxId) {
          maxId = op.id;
        }
      }
      operation.id = maxId + 1;
    }
    saved.operations.push(operation);
    saveSaved(saved);
    window.location.href = 'operations.html?month=' + month;
  });

  // видалення
  document.getElementById('btn-delete').addEventListener('click', function () {
    if (!editing) {
      return;
    }
    if (!window.confirm('Видалити операцію?')) {
      return;
    }
    const saved = loadSaved();
    saved.deleted.push(editing.id);
    saved.operations = saved.operations.filter(function (op) {
      return op.id !== editing.id;
    });
    saveSaved(saved);
    window.location.href = 'operations.html?month=' + month;
  });
}

// список операцій по днях
function renderOperations(month, filter, search, catFilter) {
  const list = document.getElementById('op-list');
  list.innerHTML = '';
  const needle = search.trim().toLowerCase();

  const byDay = {};
  for (const op of allOperations()) {
    if (!op.date.startsWith(month)) {
      continue;
    }
    if (filter !== 'all' && op.type !== filter) {
      continue;
    }
    if (catFilter !== 'all' && op.categoryId !== catFilter) {
      continue;
    }
    if (needle !== '' && (op.comment || '').toLowerCase().indexOf(needle) === -1) {
      continue;
    }
    if (!byDay[op.date]) {
      byDay[op.date] = [];
    }
    byDay[op.date].push(op);
  }
  const days = Object.keys(byDay).sort().reverse();

  if (days.length === 0) {
    list.innerHTML = emptyHtml('За цими фільтрами нічого не знайдено');
    return;
  }

  for (const day of days) {
    const dayOps = byDay[day];
    let daySum = 0;
    for (const op of dayOps) {
      if (op.type === 'income') {
        daySum += op.amount;
      } else {
        daySum -= op.amount;
      }
    }
    const d = new Date(day + 'T12:00:00');
    const dayBox = document.createElement('div');
    dayBox.className = 'day';
    const daySumClass = daySum > 0 ? ' plus' : '';
    dayBox.innerHTML = '<div class="day-head">' +
      '<span>' + dayNames[d.getDay()] + ', ' + d.getDate() + ' ' + monthNamesGen[d.getMonth()] + '</span>' +
      '<span class="day-sum' + daySumClass + '">' + formatMoney(daySum, daySum > 0) + '\u00A0грн</span>' +
      '</div>';
    for (const op of dayOps) {
      dayBox.insertAdjacentHTML('beforeend', opRowHtml(op));
    }
    list.appendChild(dayBox);
  }
}

// права колонка: підсумок, графік, топ-3
function renderOperationsSide(month) {
  const info = monthInfo(month);
  const ops = allOperations();
  let count = 0;
  for (const op of ops) {
    if (op.date.startsWith(month)) {
      count++;
    }
  }
  document.getElementById('ops-sub').textContent = monthLabel(month) + ' · ' + count + ' ' + pluralOps(count);

  const totals = monthTotals(ops, month);
  document.getElementById('ops-summary').innerHTML = summaryHtml(totals, balance(carryoverFor(month), totals.income, totals.expense));

  document.getElementById('chart-sub').textContent = monthNamesGen[info.monthNum - 1] + ' ' + info.year;
  const amounts = expensesByDay(ops, month);
  document.getElementById('chart').innerHTML = hasExpenses(amounts)
    ? dayChartSvg(amounts, chartDayForMonth(month))
    : emptyHtml('Витрат у цьому місяці ще немає');

  const rows = expenseRows(totals);
  const topBox = document.getElementById('top-cats');
  if (rows.length === 0) {
    topBox.innerHTML = emptyHtml('Витрат у цьому місяці ще немає');
  } else {
    topBox.innerHTML = topCatsHtml(rows, totals.expense);
  }
}

// сторінка Операції: фільтри і пошук
function initOperations() {
  const month = selectedMonth();
  showMonthSwitch(month);
  let filter = 'all';
  let search = '';
  let catFilter = 'all';
  const catSelect = document.getElementById('op-cat');
  let optHtml = '<option value="all">Усі категорії</option>';
  for (const category of categories) {
    optHtml += '<option value="' + category.id + '">' + escapeHtml(category.name) + '</option>';
  }
  catSelect.innerHTML = optHtml;

  function redraw() {
    renderOperations(month, filter, search, catFilter);
  }

  for (const chip of document.querySelectorAll('.chip')) {
    chip.addEventListener('click', function () {
      filter = chip.dataset.filter;
      for (const c of document.querySelectorAll('.chip')) {
        c.classList.toggle('active', c === chip);
      }
      redraw();
    });
  }
  document.getElementById('op-search').addEventListener('input', function (event) {
    search = event.target.value;
    redraw();
  });
  catSelect.addEventListener('change', function (event) {
    catFilter = event.target.value;
    redraw();
  });
  redraw();
  renderOperationsSide(month);
}

// сторінка Звіт
function renderReport() {
  const month = selectedMonth();
  const info = monthInfo(month);
  const isCurrent = isCurrentMonth(month);
  const ops = allOperations();
  const totals = monthTotals(ops, month);
  const carry = carryoverFor(month);
  const balanceValue = balance(carry, totals.income, totals.expense);

  showMonthSwitch(month);
  document.getElementById('report-sub').textContent = isCurrent
    ? monthLabel(month)
    : monthLabel(month) + ' · місяць завершено';
  document.getElementById('report-totals').innerHTML = summaryHtml(totals, balanceValue);
  const dayCount = isCurrent ? todayDay() : info.daysInMonth;
  document.getElementById('report-avg').textContent = formatMoney(Math.round(avgDailyExpense(totals.expense, dayCount))) + '\u00A0грн';
  document.getElementById('donut-sub').textContent = 'частки витрат за ' + monthNamesGen[info.monthNum - 1];

  // стовпці за всі місяці
  const monthsData = [];
  let m = settings.firstMonth;
  while (m <= currentMonthKey()) {
    const t = monthTotals(ops, m);
    monthsData.push({ label: monthNames[monthInfo(m).monthNum - 1], income: t.income, expense: t.expense });
    m = nextMonth(m);
  }
  document.getElementById('bars').innerHTML = barsSvg(monthsData);

  const rows = expenseRows(totals);
  const donut = document.getElementById('donut');
  const legend = document.getElementById('report-legend');
  const topBox = document.getElementById('report-top3');
  if (rows.length === 0) {
    donut.innerHTML = emptyHtml('Витрат у цьому місяці ще немає');
    legend.innerHTML = '';
    topBox.innerHTML = '';
    return;
  }
  donut.innerHTML = donutSvg(rows, totals.expense);
  // зміна до минулого місяця по категоріях
  const prevTotals = monthTotals(ops, prevMonth(month));
  let html = '';
  for (const row of rows) {
    const delta = expenseChange(row.fact, prevTotals.byCategory[row.id] || 0);
    html += reportRowHtml(row, totals.expense, delta);
  }
  legend.innerHTML = html;

  topBox.innerHTML = topCatsHtml(rows, totals.expense);
}

// сторінка Ліміти
function renderLimits() {
  const month = currentMonthKey();
  const info = monthInfo(month);
  const ops = allOperations();
  const totals = monthTotals(ops, month);
  const pace = paceForMonth(month);

  document.getElementById('limits-sub').textContent = monthLabel(month) + ' · сьогодні ' + todayDay() + ' ' + monthNamesGen[info.monthNum - 1];
  document.getElementById('limits-summary').innerHTML = summaryHtml(totals, balance(carryoverFor(month), totals.income, totals.expense));

  const root = document.getElementById('limits-page');
  root.innerHTML = '';
  const eff = effectiveLimits(month);
  if (eff.length === 0) {
    root.innerHTML = emptyHtml('Лімітів у цьому місяці немає');
    return;
  }

  for (const lim of eff) {
    const fact = totals.byCategory[lim.categoryId] || 0;
    const name = categoryName(lim.categoryId);
    root.insertAdjacentHTML('beforeend', limitRowHtml(lim, fact, pace));
    const card = root.lastElementChild;
    card.insertAdjacentHTML('beforeend',
      '<div class="limit-edit">' +
      '<input class="limit-input" type="text" inputmode="decimal" value="' + (lim.amount / 100) + '" data-category="' + lim.categoryId + '" aria-label="Ліміт для категорії ' + escapeHtml(name) + '">' +
      '<button class="save-btn limit-save" type="button" data-category="' + lim.categoryId + '">Зберегти</button>' +
      '</div><span class="field-error" id="err-limit-' + lim.categoryId + '"></span>');
  }

  for (const btn of root.querySelectorAll('.limit-save')) {
    btn.addEventListener('click', function () {
      const categoryId = btn.dataset.category;
      const input = root.querySelector('.limit-input[data-category="' + categoryId + '"]');
      const err = document.getElementById('err-limit-' + categoryId);

      const amount = parseAmount(input.value);
      if (amount === null) {
        err.textContent = 'Помилка формату суми';
        return;
      }
      if (amount <= 0) {
        err.textContent = 'Сума має бути більшою за нуль';
        return;
      }
      err.textContent = '';

      const saved = loadSaved();
      let replaced = false;
      for (const s of saved.limits) {
        if (s.categoryId === categoryId && s.month === month) {
          s.amount = amount;
          replaced = true;
        }
      }
      if (!replaced) {
        saved.limits.push({ categoryId: categoryId, month: month, amount: amount });
      }
      saveSaved(saved);

      renderLimits();
    });
  }
}

// експорт, імпорт, скидання
function initDataButtons() {
  const status = document.getElementById('data-status');

  document.getElementById('btn-export').addEventListener('click', function () {
    // у файл іде все: операції, ліміти, видалені
    const data = { operations: allOperations(), limits: allLimitsEffective(), deleted: loadSaved().deleted };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'budget-app-' + settings.today + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
    status.textContent = 'Експортовано операцій: ' + data.operations.length + ', лімітів: ' + data.limits.length;
  });

  const fileInput = document.getElementById('file-import');
  fileInput.addEventListener('change', function () {
    const file = fileInput.files[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = function () {
      let parsed;
      try {
        parsed = JSON.parse(reader.result);
      } catch (e) {
        status.textContent = 'Помилка: файл не є JSON';
        fileInput.value = '';
        return;
      }
      // ті самі перевірки, що й при читанні
      const valid = validateSavedData(parsed);
      saveSaved({ operations: valid.operations, limits: valid.limits, deleted: valid.deleted });
      status.textContent = 'Імпортовано операцій: ' + valid.operations.length + ', лімітів: ' + valid.limits.length +
        (valid.skipped > 0 ? ', пропущено записів: ' + valid.skipped : '');
      fileInput.value = '';
      renderLimits();
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset').addEventListener('click', function () {
    clearSaved();
    status.textContent = 'Дані скинуто до демо-даних';
    renderLimits();
  });
}

// запуск для потрібної сторінки
if (document.getElementById('limits-list')) {
  renderMonth();
}
if (document.getElementById('new-form')) {
  initNewForm();
}
if (document.getElementById('op-list')) {
  initOperations();
}
if (document.getElementById('donut')) {
  renderReport();
}
if (document.getElementById('limits-page')) {
  renderLimits();
  initDataButtons();
}
