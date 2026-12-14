// зміни користувача в localStorage, поверх демо-даних

const STORAGE_KEY = 'budget-app-data';

// kind категорії або null
function categoryKind(categoryId) {
  for (const category of categories) {
    if (category.id === categoryId) {
      return category.kind;
    }
  }
  return null;
}

// перевірка даних з localStorage або з файлу, биті записи пропускаємо
function validateSavedData(data) {
  const result = { operations: [], limits: [], deleted: [], skipped: 0 };
  if (!data || typeof data !== 'object') {
    return result;
  }
  // операція: категорія свого типу, цілі id і сума, дата
  if (Array.isArray(data.operations)) {
    for (const op of data.operations) {
      if (op && (op.type === 'expense' || op.type === 'income') &&
        categoryKind(op.categoryId) === op.type &&
        Number.isInteger(op.id) &&
        Number.isInteger(op.amount) && op.amount > 0 &&
        typeof op.date === 'string' && op.date.length === 10) {
        result.operations.push(op);
      } else {
        result.skipped++;
      }
    }
  }
  // ліміт: категорія витрат, сума > 0, місяць
  if (Array.isArray(data.limits)) {
    for (const lim of data.limits) {
      if (lim && categoryKind(lim.categoryId) === 'expense' &&
        Number.isInteger(lim.amount) && lim.amount > 0 &&
        typeof lim.month === 'string' && lim.month.length === 7) {
        result.limits.push(lim);
      } else {
        result.skipped++;
      }
    }
  }
  // видалені: лише цілі id
  if (Array.isArray(data.deleted)) {
    for (const id of data.deleted) {
      if (Number.isInteger(id)) {
        result.deleted.push(id);
      } else {
        result.skipped++;
      }
    }
  }
  return result;
}

// читаємо збережене, якщо нема або биті дані, то порожні списки
function loadSaved() {
  const empty = { operations: [], limits: [], deleted: [] };
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    return empty;
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    return empty;
  }
  const valid = validateSavedData(data);
  return { operations: valid.operations, limits: valid.limits, deleted: valid.deleted };
}

// записуємо все разом
function saveSaved(saved) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

// скидання до демо-даних
function clearSaved() {
  localStorage.removeItem(STORAGE_KEY);
}
