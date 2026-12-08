export const baseline = { attended: 156, total: 200 };

const periodsByWeekday = [0, 5, 5, 6, 4, 5, 0];
const sampleHolidays = new Set([25]);

export function scheduledPeriods(day) {
  if (!Number.isInteger(day) || day < 9 || day > 31 || sampleHolidays.has(day)) {
    return 0;
  }
  const weekday = new Date(Date.UTC(2026, 11, day)).getUTCDay();
  return periodsByWeekday[weekday];
}

export function calculateProjection(selections) {
  let present = 0;
  let missed = 0;
  for (const [day, status] of selections) {
    const periods = scheduledPeriods(day);
    if (status === 'present') present += periods;
    if (status === 'leave') missed += periods;
  }
  return {
    present,
    missed,
    percentage: (100 * (baseline.attended + present)) / (baseline.total + present + missed),
  };
}
