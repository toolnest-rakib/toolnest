import { analyzeText, formatDuration } from '../../lib/tools/text.ts';
import { el, copyText } from './shared.ts';
export function initWordCounter(): void {
  const input = el<HTMLTextAreaElement>('wc-input');
  const set = (id: string, v: string) => { el(id).textContent = v; };
  const update = () => {
    const s = analyzeText(input.value);
    set('wc-words', String(s.words)); set('wc-chars', String(s.characters));
    set('wc-chars-ns', String(s.charactersNoSpaces)); set('wc-sentences', String(s.sentences));
    set('wc-paragraphs', String(s.paragraphs)); set('wc-reading', formatDuration(s.readingTimeMinutes));
    set('wc-speaking', formatDuration(s.speakingTimeMinutes));
  };
  input.addEventListener('input', update); update();
  el('wc-clear').addEventListener('click', () => { input.value = ''; update(); input.focus(); });
  el('wc-copy').addEventListener('click', (e) => void copyText(input.value, e.currentTarget as HTMLButtonElement));
  const pasteBtn = el<HTMLButtonElement>('wc-paste');
  pasteBtn.addEventListener('click', async () => {
    try { input.value = await navigator.clipboard.readText(); update(); }
    catch { pasteBtn.textContent = 'Clipboard blocked — press Ctrl+V'; setTimeout(() => { pasteBtn.textContent = 'Paste from clipboard'; }, 2000); }
  });
}
