export function parseDateKey(dateKey) {
  const [year, month, day] = `${dateKey}`.split('-').map(Number);
  if (!year || !month || !day) {
    return null;
  }
  const isoDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return isoDate;
}

export function toDateKey(isoDate) {
  const [year, month, day] = `${isoDate}`.split('-').map(Number);
  return `${year}-${month}-${day}`;
}
