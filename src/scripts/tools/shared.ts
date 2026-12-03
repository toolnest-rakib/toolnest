/** Shared DOM helpers for tool client scripts. */
export function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id) as T | null;
  if (!node) throw new Error(`Missing element #${id}`);
  return node;
}
export function showError(box: HTMLElement, message: string): void { box.textContent = message; box.hidden = false; }
export function hideError(box: HTMLElement): void { box.hidden = true; box.textContent = ''; }
export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): (...args: A) => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...args: A) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}
export async function copyText(text: string, button?: HTMLButtonElement): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    // execCommand is deprecated but remains the only fallback when the async Clipboard API is unavailable.
    try { (document as unknown as { execCommand?: (c: string) => boolean }).execCommand?.('copy'); } catch { /* ignore */ }
    ta.remove();
  }
  if (button) { const old = button.textContent; button.textContent = 'Copied!'; setTimeout(() => { button.textContent = old; }, 1500); }
  return true;
}
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
export function downloadText(text: string, filename: string, type = 'text/plain'): void {
  downloadBlob(new Blob([text], { type }), filename);
}
export interface LoadedImage { img: HTMLImageElement; url: string; file: File; revoke: () => void; }
export function loadImageFile(file: File): Promise<LoadedImage> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url, file, revoke: () => URL.revokeObjectURL(url) });
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That file could not be read as an image. It may be corrupted or in a format your browser cannot decode.')); };
    img.src = url;
  });
}
export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error(`Your browser could not encode this image as ${type}. Try a different format.`))), type, quality);
  });
}
/** Draw an image (or source canvas region) onto a canvas; optionally fill a background first (for JPEG). */
export function drawToCanvas(opts: {
  source: CanvasImageSource; sx?: number; sy?: number; sw?: number; sh?: number;
  width: number; height: number; background?: string;
}): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(opts.width));
  canvas.height = Math.max(1, Math.round(opts.height));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported in this browser.');
  if (opts.background) { ctx.fillStyle = opts.background; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  if (opts.sw !== undefined && opts.sh !== undefined) {
    ctx.drawImage(opts.source, opts.sx ?? 0, opts.sy ?? 0, opts.sw, opts.sh, 0, 0, canvas.width, canvas.height);
  } else {
    ctx.drawImage(opts.source, 0, 0, canvas.width, canvas.height);
  }
  return canvas;
}
/** Wire a drop zone + hidden file input; calls back with the chosen file. */
export function initFilePicker(zone: HTMLElement, input: HTMLInputElement, onFile: (f: File) => void): void {
  zone.addEventListener('click', () => input.click());
  zone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
  input.addEventListener('change', () => { const f = input.files?.[0]; if (f) onFile(f); input.value = ''; });
  ['dragenter', 'dragover'].forEach((ev) => zone.addEventListener(ev, (e) => { e.preventDefault(); zone.dataset.drag = 'true'; }));
  ['dragleave', 'drop'].forEach((ev) => zone.addEventListener(ev, (e) => { e.preventDefault(); zone.dataset.drag = ''; }));
  zone.addEventListener('drop', (e) => { const f = (e as DragEvent).dataTransfer?.files?.[0]; if (f) onFile(f); });
}
