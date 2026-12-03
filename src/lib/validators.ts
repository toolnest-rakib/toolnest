export function isNonEmpty(value: unknown): value is string { return typeof value === 'string' && value.trim().length > 0; }
export function clamp(value: number, min: number, max: number): number { if (Number.isNaN(value)) return min; return Math.min(max, Math.max(min, value)); }
export const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
export function isSafeFileSize(size: number, max: number = MAX_IMAGE_BYTES): boolean { return Number.isFinite(size) && size >= 0 && size <= max; }
export function hasAllowedExtension(filename: string, allowed: string[]): boolean { const ext = filename.split('.').pop()?.toLowerCase() ?? ''; return allowed.map(a=>a.toLowerCase()).includes(ext); }
