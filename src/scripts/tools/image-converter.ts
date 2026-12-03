import { validateImageFile, formatBytes, outputFilename } from '../../lib/tools/image.ts';
import type { ImageFormat } from '../../lib/tools/image.ts';
import { el, showError, hideError, initFilePicker, loadImageFile, canvasToBlob, drawToCanvas, downloadBlob } from './shared.ts';
import type { LoadedImage } from './shared.ts';

export function initImageConverter(): void {
  const zone = el('iv-drop'); const input = el<HTMLInputElement>('iv-file');
  const errorBox = el('iv-error'); const panel = el('iv-panel');
  const preview = el<HTMLImageElement>('iv-preview');
  const formatSel = el<HTMLSelectElement>('iv-format');
  let loaded: LoadedImage | null = null; let resultBlob: Blob | null = null;
  const convert = async () => {
    if (!loaded) return;
    const format = formatSel.value as ImageFormat;
    const canvas = drawToCanvas({ source: loaded.img, width: loaded.img.naturalWidth, height: loaded.img.naturalHeight, background: format === 'image/jpeg' ? '#ffffff' : undefined });
    try {
      resultBlob = await canvasToBlob(canvas, format, 0.92);
      el('iv-original-size').textContent = formatBytes(loaded.file.size);
      el('iv-result-size').textContent = formatBytes(resultBlob.size);
      el<HTMLButtonElement>('iv-download').disabled = false;
    } catch (err) { showError(errorBox, err instanceof Error ? err.message : 'Encoding failed.'); }
  };
  initFilePicker(zone, input, (file) => {
    hideError(errorBox);
    const v = validateImageFile(file, { allowGifBmp: true }); if (v) { showError(errorBox, v); return; }
    void loadImageFile(file).then((l) => { loaded?.revoke(); loaded = l; preview.src = l.url; panel.hidden = false; void convert(); })
      .catch((err: Error) => showError(errorBox, err.message));
  });
  formatSel.addEventListener('change', () => void convert());
  el('iv-download').addEventListener('click', () => { if (resultBlob && loaded) downloadBlob(resultBlob, outputFilename(loaded.file.name, 'converted', formatSel.value as ImageFormat)); });
}
