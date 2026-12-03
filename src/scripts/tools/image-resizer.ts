import { validateImageFile, outputFilename } from '../../lib/tools/image.ts';
import type { ImageFormat } from '../../lib/tools/image.ts';
import { el, showError, hideError, initFilePicker, loadImageFile, canvasToBlob, drawToCanvas, downloadBlob } from './shared.ts';
import type { LoadedImage } from './shared.ts';

export function initImageResizer(): void {
  const zone = el('ir-drop'); const input = el<HTMLInputElement>('ir-file');
  const errorBox = el('ir-error'); const panel = el('ir-panel');
  const preview = el<HTMLImageElement>('ir-preview');
  const wIn = el<HTMLInputElement>('ir-width'); const hIn = el<HTMLInputElement>('ir-height');
  const lock = el<HTMLInputElement>('ir-lock'); const formatSel = el<HTMLSelectElement>('ir-format');
  let loaded: LoadedImage | null = null;
  const ratio = () => (loaded ? loaded.img.naturalWidth / loaded.img.naturalHeight : 1);
  wIn.addEventListener('input', () => { if (lock.checked && loaded) hIn.value = String(Math.max(1, Math.round(Number(wIn.value) / ratio()))); });
  hIn.addEventListener('input', () => { if (lock.checked && loaded) wIn.value = String(Math.max(1, Math.round(Number(hIn.value) * ratio()))); });
  document.querySelectorAll<HTMLButtonElement>('[data-ir-preset]').forEach((btn) => btn.addEventListener('click', () => {
    if (!loaded) return; const p = Number(btn.dataset.irPreset);
    wIn.value = String(Math.max(1, Math.round(loaded.img.naturalWidth * p)));
    hIn.value = String(Math.max(1, Math.round(loaded.img.naturalHeight * p)));
  }));
  initFilePicker(zone, input, (file) => {
    hideError(errorBox);
    const v = validateImageFile(file); if (v) { showError(errorBox, v); return; }
    void loadImageFile(file).then((l) => {
      loaded?.revoke(); loaded = l; preview.src = l.url; panel.hidden = false;
      wIn.value = String(l.img.naturalWidth); hIn.value = String(l.img.naturalHeight);
      el('ir-original-dims').textContent = `Original: ${l.img.naturalWidth} × ${l.img.naturalHeight} px`;
    }).catch((err: Error) => showError(errorBox, err.message));
  });
  el('ir-download').addEventListener('click', async () => {
    if (!loaded) return;
    const w = Math.round(Number(wIn.value)); const h = Math.round(Number(hIn.value));
    if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1 || w > 20000 || h > 20000) { showError(errorBox, 'Enter a width and height between 1 and 20,000 pixels.'); return; }
    hideError(errorBox);
    const format = formatSel.value as ImageFormat;
    const canvas = drawToCanvas({ source: loaded.img, width: w, height: h, background: format === 'image/jpeg' ? '#ffffff' : undefined });
    try { const blob = await canvasToBlob(canvas, format, 0.92); downloadBlob(blob, outputFilename(loaded.file.name, 'resized', format)); }
    catch (err) { showError(errorBox, err instanceof Error ? err.message : 'Encoding failed.'); }
  });
}
