/** Pure age calculation. Dates are plain {y, m, d} (m is 1-12) to avoid timezone issues. No DOM. */
export interface DateParts { y: number; m: number; d: number; }

export function isLeapYear(y: number): boolean { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
export function daysInMonth(y: number, m: number): number {
  return [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]!;
}
export function isValidDate(p: DateParts): boolean {
  return Number.isInteger(p.y) && p.m >= 1 && p.m <= 12 && p.d >= 1 && p.d <= daysInMonth(p.y, p.m);
}
export function compareDates(a: DateParts, b: DateParts): number {
  return a.y - b.y || a.m - b.m || a.d - b.d;
}
/** Serial day number (days since 1970-01-01) using a civil-date algorithm. */
export function toSerial(p: DateParts): number {
  const y = p.m <= 2 ? p.y - 1 : p.y;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const mp = (p.m + 9) % 12;
  const doy = Math.floor((153 * mp + 2) / 5) + p.d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}
export function fromSerial(serial: number): DateParts {
  const z = serial + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const y = yoe + era * 400;
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp < 10 ? mp + 3 : mp - 9;
  return { y: m <= 2 ? y + 1 : y, m, d };
}
const WEEKDAYS = ['Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'];
/** 1970-01-01 (serial 0) was a Thursday. */
export function dayOfWeek(p: DateParts): string {
  const idx = ((toSerial(p) % 7) + 7) % 7;
  return WEEKDAYS[idx]!;
}
export function parseISODate(value: string): DateParts | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const p = { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
  return isValidDate(p) ? p : null;
}
export function toISODate(p: DateParts): string {
  return `${p.y}-${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;
}
export function todayParts(now = new Date()): DateParts {
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

export interface AgeResult {
  years: number; months: number; days: number;
  totalDays: number; totalMonths: number; totalWeeks: number; remainingDaysAfterWeeks: number;
  bornWeekday: string;
  nextBirthday: DateParts; daysUntilNextBirthday: number; turningAge: number;
}

export type AgeOutcome = { ok: true; result: AgeResult } | { ok: false; error: string };

export function calculateAge(dob: DateParts, asOf: DateParts): AgeOutcome {
  if (!isValidDate(dob) || !isValidDate(asOf)) return { ok: false, error: 'Please enter a valid date.' };
  if (compareDates(dob, asOf) > 0) return { ok: false, error: 'Date of birth cannot be in the future. Choose a date on or before the "as of" date.' };
  let years = asOf.y - dob.y;
  let months = asOf.m - dob.m;
  let days = asOf.d - dob.d;
  if (days < 0) {
    months -= 1;
    const prevMonth = asOf.m === 1 ? 12 : asOf.m - 1;
    const prevYear = asOf.m === 1 ? asOf.y - 1 : asOf.y;
    days += daysInMonth(prevYear, prevMonth);
  }
  if (months < 0) { years -= 1; months += 12; }
  const totalDays = toSerial(asOf) - toSerial(dob);
  // Next birthday: this year's anniversary (Feb 29 clamps to Feb 28 in non-leap
  // years); if it is strictly before the as-of date, use next year's. If the
  // anniversary is today, it is the next birthday (0 days away).
  let nb: DateParts = { y: asOf.y, m: dob.m, d: Math.min(dob.d, daysInMonth(asOf.y, dob.m)) };
  if (compareDates(nb, asOf) < 0) {
    nb = { y: asOf.y + 1, m: dob.m, d: Math.min(dob.d, daysInMonth(asOf.y + 1, dob.m)) };
  }
  return {
    ok: true,
    result: {
      years, months, days,
      totalDays,
      totalMonths: years * 12 + months,
      totalWeeks: Math.floor(totalDays / 7),
      remainingDaysAfterWeeks: totalDays % 7,
      bornWeekday: dayOfWeek(dob),
      nextBirthday: nb,
      daysUntilNextBirthday: toSerial(nb) - toSerial(asOf),
      turningAge: nb.y - dob.y,
    },
  };
}
