/** Format a Date as e.g. "3 November 2026" (UTC, en-GB). */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Rough reading time in whole minutes at 200 words per minute (minimum 1). */
export function readingTimeMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Count words in a block of text/markdown source. */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
