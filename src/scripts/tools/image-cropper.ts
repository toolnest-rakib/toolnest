import { validateImageFile, outputFilename } from '../../lib/tools/image.ts';
import type { ImageFormat } from '../../lib/tools/image.ts';
import { el, showError, hideError, initFilePicker, loadImageFile, canvasToBlob, downloadBlob } from './shared.ts';
import type { LoadedImage } from './shared.ts';

interface Rect { x: number; y: number; w: number; h: number; }

export function initImageCropper(): void {
  const zone = el('ix-drop'); const input = el<HTMLInputElement>('ix-file');
  const errorBox = el('ix-error'); const panel = el('ix-panel');
  const stage = el('ix-stage'); const img = el<HTMLImageElement>('ix-image');
  const box = el('ix-box'); const handle = el('ix-handle');
  const readout = el('ix-readout'); const preview = el<HTMLCanvasElement>('ix-preview');
  const formatSel = el<HTMLSelectElement>('ix-format');
  let loaded: LoadedImage | null = null;
  let crop: Rect = { x: 0, y: 0, w: 100, h: 100 }; // display px
  let aspect: number | null = null; // w/h when locked

  const dispW = () => stage.clientWidth;
  const dispH = () => (loaded ? (stage.clientWidth * loaded.img.naturalHeight) / loaded.img.naturalWidth : 0);
  const factor = () => (loaded ? loaded.img.naturalWidth / stage.clientWidth : 1);

  const clampCrop = () => {
    const W = dispW(); const H = dispH();
    crop.w = Math.min(Math.max(crop.w, 20), W);
    crop.h = Math.min(Math.max(crop.h, 20), H);
    if (aspect) { crop.h = crop.w / aspect; if (crop.h > H) { crop.h = H; crop.w = crop.h * aspect; } }
    crop.x = Math.min(Math.max(crop.x, 0), W - crop.w);
    crop.y = Math.min(Math.max(crop.y, 0), H - crop.h);
  };
  const paint = () => {
    clampCrop();
    box.style.left = `${crop.x}px`; box.style.top = `${crop.y}px`;
    box.style.width = `${crop.w}px`; box.style.height = `${crop.h}px`;
    if (!loaded) return;
    const f = factor();
    const nx = Math.round(crop.x * f); const ny = Math.round(crop.y * f);
    const nw = Math.max(1, Math.round(crop.w * f)); const nh = Math.max(1, Math.round(crop.h * f));
    readout.textContent = `Crop: x ${nx}, y ${ny} — ${nw} × ${nh} px (of ${loaded.img.naturalWidth} × ${loaded.img.naturalHeight})`;
    const scale = Math.min(1, 220 / nw);
    preview.width = Math.max(1, Math.round(nw * scale)); preview.height = Math.max(1, Math.round(nh * scale));
    const ctx = preview.getContext('2d');
    if (ctx) ctx.drawImage(loaded.img, nx, ny, nw, nh, 0, 0, preview.width, preview.height);
  };
  const resetCrop = () => {
    const W = dispW(); const H = dispH();
    crop = { x: W * 0.1, y: H * 0.1, w: W * 0.8, h: H * 0.8 };
    if (aspect) { crop.h = crop.w / aspect; if (crop.y + crop.h > H) crop.h = H * 0.8, crop.w = crop.h * aspect; }
    paint();
  };
  // Pointer interaction: drag box to move, drag SE handle to resize.
  let drag: { mode: 'move' | 'resize'; startX: number; startY: number; orig: Rect } | null = null;
  const pos = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  stage.addEventListener('pointerdown', (e) => {
    if (!loaded) return;
    const p = pos(e);
    const mode = (e.target as HTMLElement) === handle ? 'resize' : 'move';
    if (mode === 'move' && !(p.x >= crop.x && p.x <= crop.x + crop.w && p.y >= crop.y && p.y <= crop.y + crop.h)) {
      crop = { ...crop, x: p.x - crop.w / 2, y: p.y - crop.h / 2 }; clampCrop();
    }
    drag = { mode, startX: p.x, startY: p.y, orig: { ...crop } };
    stage.setPointerCapture(e.pointerId); e.preventDefault(); paint();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = pos(e); const dx = p.x - drag.startX; const dy = p.y - drag.startY;
    if (drag.mode === 'move') { crop.x = drag.orig.x + dx; crop.y = drag.orig.y + dy; }
    else {
      crop.w = drag.orig.w + dx;
      crop.h = aspect ? crop.w / aspect : drag.orig.h + dy;
    }
    paint();
  });
  const endDrag = () => { drag = null; };
  stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
  window.addEventListener('resize', paint);

  document.querySelectorAll<HTMLButtonElement>('[data-ix-aspect]').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll<HTMLButtonElement>('[data-ix-aspect]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const v = btn.dataset.ixAspect;
    aspect = v && v !== 'free' ? Number(v) : null;
    if (aspect) { crop.h = crop.w / aspect; }
    paint();
  }));

  initFilePicker(zone, input, (file) => {
    hideError(errorBox);
    const v = validateImageFile(file); if (v) { showError(errorBox, v); return; }
    void loadImageFile(file).then((l) => {
      loaded?.revoke(); loaded = l; img.src = l.url; panel.hidden = false;
      requestAnimationFrame(resetCrop);
    }).catch((err: Error) => showError(errorBox, err.message));
  });

  el('ix-download').addEventListener('click', async () => {
    if (!loaded) return;
    const f = factor();
    const nx = Math.round(crop.x * f); const ny = Math.round(crop.y * f);
    const nw = Math.max(1, Math.round(crop.w * f)); const nh = Math.max(1, Math.round(crop.h * f));
    const format = formatSel.value as ImageFormat;
    const canvas = document.createElement('canvas'); canvas.width = nw; canvas.height = nh;
    const ctx = canvas.getContext('2d'); if (!ctx) { showError(errorBox, 'Canvas is not supported in this browser.'); return; }
    if (format === 'image/jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, nw, nh); }
    ctx.drawImage(loaded.img, nx, ny, nw, nh, 0, 0, nw, nh);
    try { const blob = await canvasToBlob(canvas, format, 0.92); downloadBlob(blob, outputFilename(loaded.file.name, 'cropped', format)); }
    catch (err) { showError(errorBox, err instanceof Error ? err.message : 'Encoding failed.'); }
  });
}
