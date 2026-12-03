import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateAge, parseISODate, dayOfWeek } from '../src/lib/tools/age.ts';
const d = (s: string) => { const p = parseISODate(s); assert.ok(p); return p; };

test('known case: 2000-01-15 as of 2026-12-03 = 26y 10m 18d', () => {
  const r = calculateAge(d('2000-01-15'), d('2026-12-03')); assert.ok(r.ok);
  assert.equal(r.result.years, 26); assert.equal(r.result.months, 10); assert.equal(r.result.days, 18);
});
test('leap-day DOB 2000-02-29 as of 2026-12-03', () => {
  const r = calculateAge(d('2000-02-29'), d('2026-12-03')); assert.ok(r.ok);
  assert.equal(r.result.years, 26); assert.equal(r.result.months, 9); assert.equal(r.result.days, 4);
});
test('leap-day DOB: day before clamped birthday in non-leap year', () => {
  const r = calculateAge(d('2000-02-29'), d('2025-02-27')); assert.ok(r.ok);
  assert.equal(r.result.years, 24); assert.equal(r.result.months, 11); assert.equal(r.result.days, 29);
});
test('same day = 0 age', () => {
  const r = calculateAge(d('2026-12-03'), d('2026-12-03')); assert.ok(r.ok);
  assert.equal(r.result.years, 0); assert.equal(r.result.months, 0); assert.equal(r.result.days, 0); assert.equal(r.result.totalDays, 0);
});
test('future DOB errors', () => { assert.equal(calculateAge(d('2030-01-01'), d('2026-12-03')).ok, false); });
test('total days: 2000-01-01 to 2000-01-08 = 7 days / 1 week', () => {
  const r = calculateAge(d('2000-01-01'), d('2000-01-08')); assert.ok(r.ok);
  assert.equal(r.result.totalDays, 7); assert.equal(r.result.totalWeeks, 1);
});
test('weekday: 2000-01-15 was a Saturday', () => { assert.equal(dayOfWeek(d('2000-01-15')), 'Saturday'); });
test('next birthday from 2026-12-03 for Jan 15 DOB is 2027-01-15, 43 days away', () => {
  const r = calculateAge(d('2000-01-15'), d('2026-12-03')); assert.ok(r.ok);
  assert.deepEqual(r.result.nextBirthday, { y: 2027, m: 1, d: 15 }); assert.equal(r.result.daysUntilNextBirthday, 43);
});
test('invalid date rejected by parser', () => { assert.equal(parseISODate('2026-02-30'), null); });
