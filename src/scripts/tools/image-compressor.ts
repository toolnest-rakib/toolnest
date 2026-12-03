import { validateImageFile, formatBytes, savedPercent, outputFilename } from '../../lib/tools/image.ts';
import type { ImageFormat } from '../../lib/tools/image.ts';
import { el, showError, hideError, initFilePicker, loadImageFile, canvasToBlob, drawToCanvas, downloadBlob, debounce } from './shared.ts';
import type { LoadedImage } from './shared.ts';

export function initImageCompressor(): void {
  const zone = el('ic-drop'); const input = el<HTMLInputElement>('ic-file');
  const errorBox = el('ic-error'); const panel = el('ic-panel');
  const preview = el<HTMLImageElement>('ic-preview');
  const quality = el<HTMLInputElement>('ic-quality'); const qVal = el('ic-quality-value');
  const formatSel = el<HTMLSelectElement>('ic-format');
  const jpegNote = el('ic-jpeg-note'); const pngNote = el('ic-png-note');
  let loaded: LoadedImage | null = null;
  let resultBlob: Blob | null = null; let resultFormat: ImageFormat = 'image/jpeg';

  const currentFormat = (): ImageFormat => {
    if (formatSel.value !== 'same') return formatSel.value as ImageFormat;
    const t = loaded?.file.type;
    return t === 'image/png' || t === 'image/webp' ? t : 'image/jpeg';
  };
  const render = async () => {
    if (!loaded) return;
    const format = currentFormat(); resultFormat = format;
    const q = Number(quality.value) / 100;
    jpegNote.hidden = format !== 'image/jpeg';
    pngNote.hidden = format !== 'image/png';
    const canvas = drawToCanvas({ source: loaded.img, width: loaded.img.naturalWidth, height: loaded.img.naturalHeight, background: format === 'image/jpeg' ? '#ffffff' : undefined });
    try {
      resultBlob = await canvasToBlob(canvas, format, format === 'image/png' ? undefined : q);
      el('ic-original-size').textContent = formatBytes(loaded.file.size);
      el('ic-result-size').textContent = formatBytes(resultBlob.size);
      const pct = savedPercent(loaded.file.size, resultBlob.size);
      el('ic-saved').textContent = pct >= 0 ? `${pct}% smaller` : `${Math.abs(pct)}% larger (try a lower quality)`;
      el('ic-dims').textContent = `${loaded.img.naturalWidth} × ${loaded.img.naturalHeight} px`;
      el<HTMLButtonElement>('ic-download').disabled = false;
    } catch (err) { showError(errorBox, err instanceof Error ? err.message : 'Encoding failed.'); }
  };
  const debouncedRender = debounce(() => void render(), 200);
  initFilePicker(zone, input, (file) => {
    hideError(errorBox);
    const v = validateImageFile(file);
    if (v) { showError(errorBox, v); return; }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) && !/\.(jpe?g|png|webp)$/i.test(file.name)) {
      showError(errorBox, 'The Image Compressor works with JPEG, PNG and WebP images. For GIF or BMP, use the Image Converter first.'); return;
    }
    void loadImageFile(file).then((l) => { loaded?.revoke(); loaded = l; preview.src = l.url; panel.hidden = false; void render(); })
      .catch((err: Error) => showError(errorBox, err.message));
  });
  quality.addEventListener('input', () => { qVal.textContent = `${quality.value}%`; debouncedRender(); });
  formatSel.addEventListener('change', () => void render());
  el('ic-download').addEventListener('click', () => { if (resultBlob && loaded) downloadBlob(resultBlob, outputFilename(loaded.file.name, 'compressed', resultFormat)); });
}
