export function getPreferredTheme(): 'light' | 'dark' {
  try { const s = localStorage.getItem('toolnest-theme'); if (s === 'dark' || s === 'light') return s; } catch {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
export function applyTheme(theme: 'light' | 'dark') { document.documentElement.dataset.theme = theme; try { localStorage.setItem('toolnest-theme', theme); } catch {} }
export function toggleTheme(): 'light' | 'dark' { const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(next); return next; }
