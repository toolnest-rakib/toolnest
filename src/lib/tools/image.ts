/** Pure helpers shared by the image tools. No DOM. */
export type ImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';
export const FORMAT_EXT: Record<ImageFormat, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
}
export function savedPercent(original: number, result: number): number {
  if (original <= 0) return 0;
  return Math.round(((original - result) / original) * 1000) / 10;
}
export function outputFilename(originalName: string, suffix: string, format: ImageFormat): string {
  const base = originalName.replace(/\.[^.]+$/, '') || 'image';
  return `${base}-${suffix}.${FORMAT_EXT[format]}`;
}
/** Validate a picked file for the image tools. Returns an error message or null. */
export function validateImageFile(file: { name: string; type: string; size: number }, opts?: { allowGifBmp?: boolean; maxBytes?: number }): string | null {
  const max = opts?.maxBytes ?? 20 * 1024 * 1024;
  const allowed = opts?.allowGifBmp ? ACCEPTED_IMAGE_TYPES : ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];
  const byExt = /\.(jpe?g|png|webp|gif|bmp)$/i.test(file.name);
  if (!allowed.includes(file.type) && !byExt) return 'That file is not a supported image. Please choose a JPEG, PNG, WebP, GIF or BMP image.';
  if (file.size === 0) return 'That file is empty. Please choose a different image.';
  if (file.size > max) return `That image is too large (${formatBytes(file.size)}). The maximum size is ${formatBytes(max)}.`;
  return null;
}
/** Scale crop/readout coordinates between displayed and natural image space. */
export function scaleRect<T extends { x: number; y: number; w: number; h: number }>(rect: T, factor: number): T {
  return { ...rect, x: rect.x * factor, y: rect.y * factor, w: rect.w * factor, h: rect.h * factor };
}
