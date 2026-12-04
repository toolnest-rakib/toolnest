export interface SearchItem {
  /** What kind of result this is; older index entries are all tools. */
  type?: 'tool' | 'news' | 'app';
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  description: string;
  keywords: string[];
  url: string;
}

let cachedIndex: SearchItem[] | null = null;
let loadPromise: Promise<SearchItem[]> | null = null;

export function loadSearchIndex(): Promise<SearchItem[]> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!loadPromise) {
    loadPromise = fetch('/search-index.json')
      .then((r) => (r.ok ? r.json() : []))
      .then((data: SearchItem[]) => {
        cachedIndex = Array.isArray(data) ? data : [];
        return cachedIndex;
      })
      .catch(() => {
        cachedIndex = [];
        return cachedIndex;
      });
  }
  return loadPromise;
}

export function filterTools(index: SearchItem[], rawQuery: string): SearchItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const scored = index
    .map((item) => {
      const name = item.name.toLowerCase();
      const haystack = [item.name, item.categoryName, item.description, ...item.keywords]
        .join(' ')
        .toLowerCase();
      if (!terms.every((t) => haystack.includes(t))) return null;
      let score = 0;
      if (name === q) score += 100;
      if (name.startsWith(q)) score += 50;
      if (name.includes(q)) score += 25;
      if (item.keywords.some((k) => k.toLowerCase() === q)) score += 20;
      return { item, score };
    })
    .filter((x): x is { item: SearchItem; score: number } => x !== null)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
  return scored.map((s) => s.item);
}

const debounce = <A extends unknown[]>(fn: (...args: A) => void, ms: number) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: A) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};

/** Wire up one [data-search] block: input + results listbox + empty state. */
export function initSearch(root: HTMLElement): void {
  const input = root.querySelector<HTMLInputElement>('[data-search-input]');
  const list = root.querySelector<HTMLUListElement>('[data-search-results]');
  const empty = root.querySelector<HTMLElement>('[data-search-empty]');
  if (!input || !list) return;

  let results: SearchItem[] = [];
  let activeIndex = -1;

  const close = () => {
    list.hidden = true;
    if (empty) empty.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    activeIndex = -1;
  };

  const setActive = (idx: number) => {
    activeIndex = idx;
    list.querySelectorAll<HTMLAnchorElement>('[data-search-link]').forEach((a, i) => {
      const on = i === idx;
      a.dataset.active = on ? 'true' : 'false';
      a.style.background = on ? 'var(--tn-soft, #eef2f7)' : '';
      if (on) input.setAttribute('aria-activedescendant', a.id);
    });
    if (idx < 0) input.removeAttribute('aria-activedescendant');
  };

  const render = () => {
    const q = input.value.trim();
    document.dispatchEvent(new CustomEvent('toolnest:search', { detail: { query: q } }));
    if (!q) {
      results = [];
      list.innerHTML = '';
      close();
      return;
    }
    if (results.length === 0) {
      list.innerHTML = '';
      list.hidden = true;
      if (empty) empty.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      return;
    }
    if (empty) empty.hidden = true;
    list.innerHTML = results
      .slice(0, 8)
      .map(
        (r, i) => `<li role="option" id="${input.id}-opt-${i}" aria-selected="${i === activeIndex}">
          <a data-search-link href="${r.url}" class="flex items-baseline justify-between gap-3 px-4 py-2.5 no-underline hover:bg-[var(--tn-soft,#eef2f7)] focus:bg-[var(--tn-soft,#eef2f7)]">
            <span class="font-medium">${escapeHtml(r.name)}</span>
            <span class="shrink-0 text-xs" style="color:var(--tn-muted)">${escapeHtml(r.categoryName)}</span>
          </a></li>`,
      )
      .join('');
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    setActive(activeIndex >= 0 && activeIndex < results.length ? activeIndex : -1);
  };

  const runSearch = debounce(async () => {
    const index = await loadSearchIndex();
    results = filterTools(index, input.value);
    activeIndex = -1;
    render();
  }, 120);

  input.addEventListener('input', runSearch);
  input.addEventListener('focus', () => {
    if (input.value.trim()) runSearch();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (list.hidden || results.length === 0) return;
      e.preventDefault();
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      const next = (activeIndex + delta + Math.min(results.length, 8)) % Math.min(results.length, 8);
      setActive(next);
    } else if (e.key === 'Enter') {
      const target = results[activeIndex >= 0 ? activeIndex : 0];
      if (target && input.value.trim()) {
        e.preventDefault();
        window.location.href = target.url;
      }
    } else if (e.key === 'Escape') {
      close();
    }
  });
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target as Node)) close();
  });
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function initAllSearch(): void {
  document.querySelectorAll<HTMLElement>('[data-search]').forEach((el) => initSearch(el));
}
