import { percentOf, whatPercent, percentChange, reversePercentage, formatNumber } from '../../lib/tools/percentage.ts';
import type { PctResult } from '../../lib/tools/percentage.ts';
import { el, showError, hideError } from './shared.ts';
export function initPercentageCalculator(): void {
  const errorBox = el('pc-error');
  const num = (id: string) => parseFloat(el<HTMLInputElement>(id).value);
  const render = (targetId: string, r: PctResult, suffix = '') => {
    const out = el(targetId);
    if (!r.ok) { showError(errorBox, r.error); out.innerHTML = ''; return; }
    hideError(errorBox);
    out.innerHTML = '';
    const big = document.createElement('p');
    big.className = 'text-2xl font-bold'; big.textContent = `${formatNumber(r.value)}${suffix}`;
    const steps = document.createElement('p');
    steps.className = 'mt-1 text-sm'; steps.style.color = 'var(--tn-muted)';
    steps.textContent = r.steps.join('  ·  ');
    out.append(big, steps);
  };
  el('pc-a-btn').addEventListener('click', () => render('pc-a-result', percentOf(num('pc-a-x'), num('pc-a-y'))));
  el('pc-b-btn').addEventListener('click', () => render('pc-b-result', whatPercent(num('pc-b-x'), num('pc-b-y')), '%'));
  el('pc-c-btn').addEventListener('click', () => {
    const r = percentChange(num('pc-c-from'), num('pc-c-to'));
    render('pc-c-result', r, '%');
    if (r.ok && 'direction' in r && r.direction) {
      const p = document.createElement('p'); p.className = 'mt-1 font-medium';
      p.textContent = r.direction === 'no change' ? 'No change.' : `That is a ${r.direction} of ${formatNumber(Math.abs(r.value))}%.`;
      el('pc-c-result').appendChild(p);
    }
  });
  el('pc-d-btn').addEventListener('click', () => {
    const kind = el<HTMLSelectElement>('pc-d-kind').value === 'decrease' ? 'decrease' : 'increase';
    render('pc-d-result', reversePercentage(num('pc-d-final'), num('pc-d-p'), kind));
  });
}
