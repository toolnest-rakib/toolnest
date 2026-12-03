import { UNIT_CATEGORIES, getCategory, convertUnits, formatConverted } from '../../lib/tools/units.ts';
import { el } from './shared.ts';
export function initUnitConverter(): void {
  const catSel = el<HTMLSelectElement>('uc-category');
  const fromSel = el<HTMLSelectElement>('uc-from');
  const toSel = el<HTMLSelectElement>('uc-to');
  const input = el<HTMLInputElement>('uc-input');
  const result = el('uc-result');
  const note = el('uc-note');
  const tbody = el<HTMLTableSectionElement>('uc-table-body');
  catSel.innerHTML = UNIT_CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  const fillUnits = () => {
    const cat = getCategory(catSel.value); if (!cat) return;
    const opts = cat.units.map((u) => `<option value="${u.id}">${u.name} (${u.symbol})</option>`).join('');
    fromSel.innerHTML = opts; toSel.innerHTML = opts;
    toSel.selectedIndex = Math.min(1, cat.units.length - 1);
    note.textContent = cat.note ?? '';
    note.hidden = !cat.note;
  };
  const update = () => {
    const cat = getCategory(catSel.value); if (!cat) return;
    const value = parseFloat(input.value);
    if (!Number.isFinite(value)) { result.textContent = 'Enter a value to convert.'; tbody.innerHTML = ''; return; }
    const converted = convertUnits(cat.id, value, fromSel.value, toSel.value);
    const fromUnit = cat.units.find((u) => u.id === fromSel.value);
    const toUnit = cat.units.find((u) => u.id === toSel.value);
    result.textContent = converted === null ? 'Conversion not available.' : `${formatConverted(value)} ${fromUnit?.symbol ?? ''} = ${formatConverted(converted)} ${toUnit?.symbol ?? ''}`;
    tbody.innerHTML = cat.units.map(() => '<tr><td></td><td></td></tr>').join('');
    [...tbody.rows].forEach((row, i) => {
      const u = cat.units[i]!; const v = convertUnits(cat.id, value, fromSel.value, u.id);
      row.cells[0]!.textContent = `${u.name} (${u.symbol})`;
      row.cells[1]!.textContent = v === null ? '—' : formatConverted(v);
    });
  };
  catSel.addEventListener('change', () => { fillUnits(); update(); });
  fromSel.addEventListener('change', update); toSel.addEventListener('change', update);
  input.addEventListener('input', update);
  el('uc-swap').addEventListener('click', () => { const t = fromSel.value; fromSel.value = toSel.value; toSel.value = t; update(); });
  fillUnits(); input.value = '1'; update();
}
