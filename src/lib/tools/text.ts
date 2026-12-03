/** Pure text logic for Word Counter, Case Converter and Text Analyzer. No DOM. */

export interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
}

export function splitWords(text: string): string[] {
  const m = text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
  return m ?? [];
}

export function countSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const parts = trimmed.split(/[.!?]+(?:\s|$)/).map((s) => s.trim()).filter(Boolean);
  // Text with words but no terminator still counts as one sentence.
  return Math.max(parts.length, splitWords(trimmed).length > 0 ? 1 : 0);
}

export function countParagraphs(text: string): number {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean).length;
}

export function analyzeText(text: string): TextStats {
  const words = splitWords(text).length;
  return {
    words,
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length,
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    readingTimeMinutes: words / 200,
    speakingTimeMinutes: words / 130,
  };
}

export function formatDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return '0 sec';
  const totalSeconds = Math.round(minutes * 60);
  if (totalSeconds < 60) return `${totalSeconds} sec`;
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return s ? `${m} min ${s} sec` : `${m} min`;
}

export function toUpperCase(text: string): string { return text.toUpperCase(); }
export function toLowerCase(text: string): string { return text.toLowerCase(); }

/** Small words kept lowercase inside a title (not at start/end). */
const SMALL_WORDS = new Set(['a','an','the','and','but','or','nor','for','so','yet','at','by','in','into','of','on','onto','to','up','with','as','per','via']);

/**
 * Title Case: capitalise the first letter of each word, lowercasing the rest,
 * except a small set of articles/prepositions/short conjunctions which stay
 * lowercase when they appear in the middle of the title.
 */
export function toTitleCase(text: string): string {
  const words = text.split(/(\s+)/);
  const wordIdx = words.map((w, i) => (/\S/.test(w) ? i : -1)).filter((i) => i >= 0);
  const first = wordIdx[0]; const last = wordIdx[wordIdx.length - 1];
  return words.map((w, i) => {
    if (!/\S/.test(w)) return w;
    const lower = w.toLowerCase();
    if (i !== first && i !== last && SMALL_WORDS.has(lower.replace(/[^a-z]/g, '')) && /^[a-z]+$/.test(lower)) return lower;
    return lower.replace(/(\p{L})/u, (c) => c.toUpperCase());
  }).join('');
}

export function toSentenceCase(text: string): string {
  const lower = text.toLowerCase();
  return lower.replace(/(^\s*\p{L})|([.!?]\s+\p{L})/gu, (m) => m.toUpperCase());
}

export function toAlternatingCase(text: string): string {
  let upper = true;
  return [...text].map((ch) => {
    if (/\p{L}/u.test(ch)) { const out = upper ? ch.toUpperCase() : ch.toLowerCase(); upper = !upper; return out; }
    return ch;
  }).join('');
}

export interface WordFrequency { word: string; count: number; }

export interface DetailedAnalysis extends TextStats {
  averageWordLength: number;
  averageSentenceLength: number;
  longestWords: string[];
  uniqueWords: number;
  topWords: WordFrequency[];
  fleschReadingEase: number | null;
  fleschLabel: string;
}

export function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const groups = w.replace(/e$/, '').match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

export function fleschLabel(score: number): string {
  if (score >= 90) return 'Very easy';
  if (score >= 80) return 'Easy';
  if (score >= 70) return 'Fairly easy';
  if (score >= 60) return 'Standard';
  if (score >= 50) return 'Fairly difficult';
  if (score >= 30) return 'Difficult';
  return 'Very difficult';
}

export function analyzeTextDetailed(text: string): DetailedAnalysis {
  const base = analyzeText(text);
  const words = splitWords(text);
  const lower = words.map((w) => w.toLowerCase());
  const freq = new Map<string, number>();
  for (const w of lower) freq.set(w, (freq.get(w) ?? 0) + 1);
  const topWords = [...freq.entries()].map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word)).slice(0, 10);
  const maxLen = words.reduce((m, w) => Math.max(m, w.length), 0);
  const longestWords = [...new Set(words.filter((w) => w.length === maxLen && maxLen > 0))].slice(0, 5);
  let flesch: number | null = null;
  if (words.length >= 3 && base.sentences > 0) {
    const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
    flesch = Math.round((206.835 - 1.015 * (words.length / base.sentences) - 84.6 * (syllables / words.length)) * 10) / 10;
  }
  return {
    ...base,
    averageWordLength: words.length ? Math.round((words.reduce((s, w) => s + w.length, 0) / words.length) * 100) / 100 : 0,
    averageSentenceLength: base.sentences ? Math.round((words.length / base.sentences) * 100) / 100 : 0,
    longestWords,
    uniqueWords: freq.size,
    topWords,
    fleschReadingEase: flesch,
    fleschLabel: flesch === null ? 'Not enough text' : fleschLabel(flesch),
  };
}
