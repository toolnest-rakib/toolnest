/** Pure percentage logic. No DOM. */
export type PctResult = { ok: true; value: number; steps: string[] } | { ok: false; error: string };
const err = (error: string): PctResult => ({ ok: false, error });
function finite(...vals: number[]): boolean { return vals.every((v) => Number.isFinite(v)); }

/** (a) What is percent% of total? */
export function percentOf(percent: number, total: number): PctResult {
  if (!finite(percent, total)) return err('Please enter valid numbers in both fields.');
  const value = (percent / 100) * total;
  return { ok: true, value, steps: [`${percent}% of ${total} = ${total} × ${percent} ÷ 100`, `= ${formatNumber(value)}`] };
}
/** (b) part is what percent of whole? */
export function whatPercent(part: number, whole: number): PctResult {
  if (!finite(part, whole)) return err('Please enter valid numbers in both fields.');
  if (whole === 0) return err('The whole value cannot be zero — division by zero is undefined.');
  const value = (part / whole) * 100;
  return { ok: true, value, steps: [`${part} ÷ ${whole} = ${formatNumber(part / whole)}`, `× 100 = ${formatNumber(value)}%`] };
}
/** (c) Percentage change from `from` to `to`. */
export function percentChange(from: number, to: number): PctResult & { direction?: 'increase' | 'decrease' | 'no change' } {
  if (!finite(from, to)) return err('Please enter valid numbers in both fields.');
  if (from === 0) return err('The starting value cannot be zero — percentage change from zero is undefined.');
  const value = ((to - from) / Math.abs(from)) * 100;
  const direction = to > from ? 'increase' : to < from ? 'decrease' : 'no change';
  return { ok: true, value, direction, steps: [`Change = ${to} − ${from} = ${formatNumber(to - from)}`, `${formatNumber(to - from)} ÷ ${formatNumber(Math.abs(from))} × 100 = ${formatNumber(value)}%`, `This is a ${direction}${direction === 'no change' ? '' : ` of ${formatNumber(Math.abs(value))}%`}.`] };
}
/** (d) Reverse percentage: final value after a +/- percent% change — find the original. */
export function reversePercentage(finalValue: number, percent: number, kind: 'increase' | 'decrease'): PctResult {
  if (!finite(finalValue, percent)) return err('Please enter valid numbers in both fields.');
  const factor = kind === 'increase' ? 1 + percent / 100 : 1 - percent / 100;
  if (factor === 0) return err('A 100% decrease leaves zero, so the original value cannot be recovered.');
  if (factor < 0) return err('That percentage change is not possible (it would take the value past zero and back).');
  const value = finalValue / factor;
  return { ok: true, value, steps: [`${finalValue} is the result after a ${percent}% ${kind}, so it equals original × ${formatNumber(factor)}`, `Original = ${finalValue} ÷ ${formatNumber(factor)} = ${formatNumber(value)}`] };
}
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Math.round(n * 1e10) / 1e10;
  return String(rounded);
}
