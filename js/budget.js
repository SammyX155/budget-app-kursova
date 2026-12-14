// розрахунки бюджету, без роботи зі сторінкою

// (2.1), (2.2) доходи і витрати місяця + витрати по категоріях
function monthTotals(operations, month) {
  let income = 0;
  let expense = 0;
  const byCategory = {};
  for (const operation of operations) {
    if (operation.date.startsWith(month)) {
      if (operation.type === 'income') {
        income += operation.amount;
      } else {
        expense += operation.amount;
        byCategory[operation.categoryId] = (byCategory[operation.categoryId] || 0) + operation.amount;
      }
    }
  }
  return { income, expense, byCategory };
}

// (2.3) залишок: перенесення + доходи - витрати
function balance(carryoverValue, income, expense) {
  return carryoverValue + income - expense;
}

// (2.4) перенесення в наступний місяць
function carryover(balanceValue, rule) {
  if (rule === 'all') {
    return balanceValue;
  }
  if (rule === 'negative') {
    return Math.min(balanceValue, 0);
  }
  return 0;
}

// (2.5) скільки % ліміту витрачено (множимо до ділення, щоб 75 і 100 були точні)
function limitUsage(fact, limit) {
  return fact * 100 / limit;
}

// стан ліміту: до 75 норма, до 100 увага, далі перевищено
function limitState(usage) {
  if (usage < 75) {
    return 'normal';
  }
  if (usage < 100) {
    return 'warning';
  }
  return 'over';
}

// (2.6) позначка сьогодні в %
function paceMarker(today) {
  const year = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7));
  const day = Number(today.slice(8, 10));
  const daysInMonth = new Date(year, month, 0).getDate();
  return day * 100 / daysInMonth;
}

// витрати по днях для графіка, [0] - перше число
function expensesByDay(operations, month) {
  const year = Number(month.slice(0, 4));
  const mon = Number(month.slice(5, 7));
  const daysInMonth = new Date(year, mon, 0).getDate();
  const amounts = [];
  for (let i = 0; i < daysInMonth; i++) {
    amounts.push(0);
  }
  for (const operation of operations) {
    if (operation.date.startsWith(month) && operation.type === 'expense') {
      const day = Number(operation.date.slice(8, 10));
      amounts[day - 1] += operation.amount;
    }
  }
  return amounts;
}

// (2.7) частка заощаджень, без доходів null
function savingsRate(income, expense) {
  if (income <= 0) {
    return null;
  }
  return (income - expense) * 100 / income;
}

// наступний і попередній місяць
function nextMonth(month) {
  const year = Number(month.slice(0, 4));
  const mon = Number(month.slice(5, 7));
  if (mon === 12) {
    return (year + 1) + '-01';
  }
  return month.slice(0, 5) + String(mon + 1).padStart(2, '0');
}

function prevMonth(month) {
  const year = Number(month.slice(0, 4));
  const mon = Number(month.slice(5, 7));
  if (mon === 1) {
    return (year - 1) + '-12';
  }
  return month.slice(0, 5) + String(mon - 1).padStart(2, '0');
}

// перенесення в month: від firstMonth переносимо залишки по черзі
function carryoverForMonth(operations, month, rule, baseCarryover, firstMonth) {
  let result = baseCarryover;
  let m = firstMonth;
  while (m < month) {
    const totals = monthTotals(operations, m);
    const balanceValue = balance(result, totals.income, totals.expense);
    result = carryover(balanceValue, rule);
    m = nextMonth(m);
  }
  return result;
}

// (2.8) середні витрати за день a = V / d
function avgDailyExpense(expense, dayCount) {
  if (dayCount <= 0) {
    return 0;
  }
  return expense / dayCount;
}

// (2.9) прогноз на кінець місяця F = V * n / d
function forecastExpense(expense, dayCount, daysInMonth) {
  if (dayCount <= 0) {
    return 0;
  }
  return expense * daysInMonth / dayCount;
}

// (2.10) зміна витрат до минулого місяця в %, якщо там 0 то null
function expenseChange(expense, prevExpense) {
  if (prevExpense === 0) {
    return null;
  }
  return (expense - prevExpense) * 100 / prevExpense;
}

// текст суми -> копійки, null якщо формат не той
function parseAmount(text) {
  let str = String(text).trim().replace(',', '.');
  let negative = false;
  if (str.startsWith('-')) {
    negative = true;
    str = str.slice(1);
  }
  let dots = 0;
  for (const letter of str) {
    if (letter === '.') {
      dots++;
    } else if (letter < '0' || letter > '9') {
      return null;
    }
  }
  if (str === '' || dots > 1) {
    return null;
  }
  const parts = str.split('.');
  if (parts[0] === '' || (parts.length === 2 && parts[1].length > 2)) {
    return null;
  }
  const kopecks = Math.round(Number(str) * 100);
  return negative ? -kopecks : kopecks;
}

// алгоритм 2: перевірка нової операції
function validateOperation(data, categories, month) {
  const errors = {};

  const amount = parseAmount(data.amount);
  if (amount === null) {
    errors.amount = 'Помилка формату суми';
  } else if (amount <= 0) {
    errors.amount = 'Сума має бути більшою за нуль';
  }

  let categoryOk = false;
  for (const category of categories) {
    if (category.id === data.categoryId) {
      categoryOk = category.kind === data.type;
    }
  }
  if (!categoryOk) {
    errors.category = 'Категорія не відповідає типу операції';
  }

  if (!String(data.date).startsWith(month)) {
    errors.date = 'Дата має бути в межах поточного місяця';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors: errors };
  }
  return {
    ok: true,
    operation: {
      type: data.type,
      amount: amount,
      categoryId: data.categoryId,
      date: data.date,
      comment: data.comment || '',
    },
  };
}
