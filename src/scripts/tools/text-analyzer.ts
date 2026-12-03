import { analyzeTextDetailed, formatDuration } from '../../lib/tools/text.ts';
import { el } from './shared.ts';
export function initTextAnalyzer(): void {
  const input = el<HTMLTextAreaElement>('ta-input');
  const set = (id: string, v: string) => { el(id).textContent = v; };
  const tbody = el<HTMLTableSectionElement>('ta-freq-body');
  const update = () => {
    const a = analyzeTextDetailed(input.value);
    set('ta-words', String(a.words)); set('ta-chars', String(a.characters));
    set('ta-sentences', String(a.sentences)); set('ta-paragraphs', String(a.paragraphs));
    set('ta-avg-word', String(a.averageWordLength)); set('ta-avg-sentence', String(a.averageSentenceLength));
    set('ta-unique', String(a.uniqueWords));
    set('ta-longest', a.longestWords.length ? a.longestWords.join(', ') : '—');
    set('ta-flesch', a.fleschReadingEase === null ? '—' : `${a.fleschReadingEase} (${a.fleschLabel})`);
    set('ta-reading', formatDuration(a.readingTimeMinutes)); set('ta-speaking', formatDuration(a.speakingTimeMinutes));
    tbody.innerHTML = a.topWords.length
      ? a.topWords.map(() => `<tr><td></td><td></td><td></td></tr>`).join('')
      : '<tr><td colspan="3" style="color:var(--tn-muted)">Type or paste text to see word frequency.</td></tr>';
    [...tbody.rows].forEach((row, i) => {
      const r = a.topWords[i]; if (!r) return;
      row.cells[0]!.textContent = String(i + 1); row.cells[1]!.textContent = r.word; row.cells[2]!.textContent = String(r.count);
    });
  };
  input.addEventListener('input', update); update();
  el('ta-clear').addEventListener('click', () => { input.value = ''; update(); input.focus(); });
}
