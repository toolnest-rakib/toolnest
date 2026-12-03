import { calculateAge, parseISODate, toISODate, todayParts } from '../../lib/tools/age.ts';
import { el, showError, hideError } from './shared.ts';
export function initAgeCalculator(): void {
  const dobInput = el<HTMLInputElement>('ac-dob');
  const asOfInput = el<HTMLInputElement>('ac-asof');
  const errorBox = el('ac-error');
  const result = el('ac-result');
  asOfInput.value = toISODate(todayParts());
  const set = (id: string, v: string) => { el(id).textContent = v; };
  const run = () => {
    hideError(errorBox);
    const dob = parseISODate(dobInput.value);
    const asOf = parseISODate(asOfInput.value);
    if (!dob) { result.hidden = true; if (dobInput.value) showError(errorBox, 'Please choose a valid date of birth.'); return; }
    if (!asOf) { result.hidden = true; showError(errorBox, 'Please choose a valid "as of" date.'); return; }
    const r = calculateAge(dob, asOf);
    if (!r.ok) { result.hidden = true; showError(errorBox, r.error); return; }
    result.hidden = false;
    const a = r.result;
    set('ac-age', `${a.years} years, ${a.months} months, ${a.days} days`);
    set('ac-total-days', a.totalDays.toLocaleString());
    set('ac-total-months', a.totalMonths.toLocaleString());
    set('ac-total-weeks', `${a.totalWeeks.toLocaleString()} weeks and ${a.remainingDaysAfterWeeks} days`);
    set('ac-weekday', a.bornWeekday);
    set('ac-next-bday', `${toISODate(a.nextBirthday)} — in ${a.daysUntilNextBirthday} day${a.daysUntilNextBirthday === 1 ? '' : 's'} (turning ${a.turningAge})`);
  };
  dobInput.addEventListener('change', run);
  asOfInput.addEventListener('change', run);
  el('ac-btn').addEventListener('click', run);
}
