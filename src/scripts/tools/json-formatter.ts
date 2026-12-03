import { formatJson, minifyJson, parseJson, MAX_JSON_CHARS } from '../../lib/tools/json.ts';
import { el, showError, hideError, copyText, downloadText } from './shared.ts';
const SAMPLE = { name: 'ToolNest', type: 'online tools', free: true, tools: ['Image Compressor', 'JSON Formatter', 'QR Code Generator'], stats: { tools: 12, categories: 4, uploads: 0 } };
export function initJsonFormatter(): void {
  const input = el<HTMLTextAreaElement>('jf-input');
  const output = el<HTMLElement>('jf-output');
  const errorBox = el('jf-error');
  const status = el('jf-status');
  const run = (mode: 'format' | 'minify' | 'validate') => {
    hideError(errorBox); status.textContent = '';
    const text = input.value;
    if (!text.trim()) { showError(errorBox, 'Paste some JSON first — the input is empty.'); return; }
    if (text.length > MAX_JSON_CHARS) { showError(errorBox, `Input is too large (${text.length.toLocaleString()} characters). The limit is ${MAX_JSON_CHARS.toLocaleString()} characters.`); return; }
    const indent = (el<HTMLSelectElement>('jf-indent').value === '4' ? 4 : 2) as 2 | 4;
    const r = mode === 'minify' ? minifyJson(text) : mode === 'format' ? formatJson(text, indent) : parseJson(text);
    if (!r.ok) {
      output.textContent = '';
      const loc = r.error.line !== null ? ` Line ${r.error.line}, column ${r.error.column}.` : '';
      showError(errorBox, `Invalid JSON: ${r.error.message}.${loc}`);
      return;
    }
    if (mode === 'validate') { output.textContent = ''; status.textContent = '✓ Valid JSON — no errors found.'; return; }
    output.textContent = r.formatted;
  };
  el('jf-format').addEventListener('click', () => run('format'));
  el('jf-minify').addEventListener('click', () => run('minify'));
  el('jf-validate').addEventListener('click', () => run('validate'));
  el('jf-sample').addEventListener('click', () => { input.value = JSON.stringify(SAMPLE); run('format'); });
  el('jf-copy').addEventListener('click', (e) => { if (output.textContent) void copyText(output.textContent, e.currentTarget as HTMLButtonElement); });
  el('jf-download').addEventListener('click', () => { if (output.textContent) downloadText(output.textContent, 'formatted.json', 'application/json'); });
  el('jf-clear').addEventListener('click', () => { input.value = ''; output.textContent = ''; hideError(errorBox); status.textContent = ''; });
}
