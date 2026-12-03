import { toUpperCase, toLowerCase, toTitleCase, toSentenceCase, toAlternatingCase } from '../../lib/tools/text.ts';
import { el, copyText, downloadText } from './shared.ts';
export function initCaseConverter(): void {
  const input = el<HTMLTextAreaElement>('cc-input');
  const apply = (fn: (s: string) => string) => () => { input.value = fn(input.value); input.focus(); };
  el('cc-upper').addEventListener('click', apply(toUpperCase));
  el('cc-lower').addEventListener('click', apply(toLowerCase));
  el('cc-title').addEventListener('click', apply(toTitleCase));
  el('cc-sentence').addEventListener('click', apply(toSentenceCase));
  el('cc-alternating').addEventListener('click', apply(toAlternatingCase));
  el('cc-copy').addEventListener('click', (e) => void copyText(input.value, e.currentTarget as HTMLButtonElement));
  el('cc-download').addEventListener('click', () => downloadText(input.value, 'converted-text.txt'));
  el('cc-clear').addEventListener('click', () => { input.value = ''; input.focus(); });
}
