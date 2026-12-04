#!/usr/bin/env node
/**
 * ToolNest SEO audit — crawls the built site in dist/ and reports:
 *  - pages missing <title>, meta description or canonical link
 *  - duplicate titles or meta descriptions across pages
 *  - pages with other than exactly one <h1>, and heading-order skips (h1->h3)
 *  - <img> tags without alt text
 *  - broken internal links (href/src targets that do not exist in dist/)
 *  - application/ld+json blocks that fail JSON.parse
 *
 * Usage:  npm run build && node scripts/seo-audit.mjs [distDir]
 * Exits 1 if any problem is found, 0 when clean.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..', 'dist'));

if (!existsSync(dist)) {
  console.error(`seo-audit: dist directory not found at ${dist} — run "npm run build" first.`);
  process.exit(2);
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
const problems = [];
const titles = new Map();
const descriptions = new Map();

const get = (html, re) => html.match(re)?.[1]?.trim();

function targetExists(urlPath, fromFile) {
  // Strip query/hash.
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean) return true;
  const decoded = decodeURIComponent(clean);
  const candidates = decoded.startsWith('/')
    ? [join(dist, decoded), join(dist, decoded, 'index.html')]
    : [resolve(dirname(fromFile), decoded), resolve(dirname(fromFile), decoded, 'index.html')];
  return candidates.some((c) => existsSync(c) && statSync(c).isFile());
}

for (const file of htmlFiles) {
  const page = '/' + file.slice(dist.length + 1).replace(/\\/g, '/');
  const rawHtml = readFileSync(file, 'utf8');
  // JSON-LD is extracted from the raw HTML below; all other checks run on the
  // document with script/style bodies removed, since strings inside scripts
  // (e.g. JS template literals) are not links or headings in the document.
  const html = rawHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  const title = get(html, /<title>([^<]*)<\/title>/i);
  const description = get(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = get(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);

  if (!title) problems.push(`${page}: missing <title>`);
  if (!description) problems.push(`${page}: missing meta description`);
  if (!canonical) problems.push(`${page}: missing canonical link`);
  if (title) {
    if (titles.has(title)) problems.push(`${page}: duplicate title also on ${titles.get(title)} — "${title}"`);
    else titles.set(title, page);
  }
  if (description) {
    if (descriptions.has(description)) problems.push(`${page}: duplicate meta description also on ${descriptions.get(description)}`);
    else descriptions.set(description, page);
  }

  // OG / Twitter essentials
  for (const prop of ['og:title', 'og:description', 'og:type', 'og:url']) {
    if (!new RegExp(`<meta\\s+property="${prop}"`, 'i').test(html)) problems.push(`${page}: missing ${prop}`);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description']) {
    if (!new RegExp(`<meta\\s+name="${name}"`, 'i').test(html)) problems.push(`${page}: missing ${name}`);
  }

  // Headings: exactly one h1, no level skips in document order.
  const headings = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
  const h1Count = headings.filter((h) => h === 1).length;
  if (h1Count !== 1) problems.push(`${page}: has ${h1Count} <h1> elements (expected exactly 1)`);
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] > headings[i - 1] + 1) {
      problems.push(`${page}: heading order skips from h${headings[i - 1]} to h${headings[i]}`);
      break;
    }
  }

  // Images must carry alt text.
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt="/i.test(m[0])) problems.push(`${page}: <img> without alt — ${m[0].slice(0, 80)}`);
  }

  // JSON-LD blocks must parse (checked against the raw HTML).
  for (const m of rawHtml.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch (e) { problems.push(`${page}: invalid JSON-LD — ${e.message}`); }
  }

  // Internal links must resolve.
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const url = m[1];
    if (/^(https?:)?\/\//i.test(url) || /^(mailto:|tel:|data:|javascript:|#)/i.test(url)) continue;
    if (!targetExists(url, file)) problems.push(`${page}: broken internal link — ${url}`);
  }
}

// ---- ToolNest News checks -------------------------------------------------
// The Google News sitemap and RSS feed are XML endpoints, not HTML pages, so
// they are not covered by the crawl above; verify them (and the per-article
// NewsArticle schema + health disclaimer) explicitly.
const newsSitemapPath = join(dist, 'news-sitemap.xml');
if (!existsSync(newsSitemapPath)) {
  problems.push('/news-sitemap.xml: file missing from dist');
} else {
  const xml = readFileSync(newsSitemapPath, 'utf8');
  if (!xml.includes('xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"')) {
    problems.push('/news-sitemap.xml: missing Google News namespace');
  }
  for (const m of xml.matchAll(/<news:publication_date>([^<]+)<\/news:publication_date>/g)) {
    const ageMs = Date.now() - new Date(m[1]).getTime();
    if (!(ageMs >= 0 && ageMs <= 48 * 60 * 60 * 1000)) {
      problems.push(`/news-sitemap.xml: entry dated ${m[1]} is outside the 48-hour Google News window`);
    }
  }
}
const rssPath = join(dist, 'news', 'rss.xml');
if (!existsSync(rssPath)) {
  problems.push('/news/rss.xml: file missing from dist');
} else {
  const rss = readFileSync(rssPath, 'utf8');
  if (!rss.includes('<rss version="2.0"')) problems.push('/news/rss.xml: not an RSS 2.0 document');
  if (!rss.includes('<item>')) problems.push('/news/rss.xml: contains no items');
}
for (const file of htmlFiles) {
  const page = '/' + file.slice(dist.length + 1).replace(/\\/g, '/');
  if (!/^\/news\/[^/]+\/index\.html$/.test(page)) continue;
  const raw = readFileSync(file, 'utf8');
  if (!raw.includes('"@type":"NewsArticle"')) problems.push(`${page}: missing NewsArticle JSON-LD`);
  if (!raw.includes('Health disclaimer')) problems.push(`${page}: missing health disclaimer box`);
}

// ---- ToolNest Free Apps checks --------------------------------------------
// The apps directory must never link to APK files or unofficial download
// sites: every external link on an app detail page must point to Google
// Play, F-Droid, or the official website of a listed app. Detail pages must
// also carry SoftwareApplication JSON-LD and the download-safety message.
const APP_ALLOWED_HOSTS = new Set([
  'play.google.com', 'f-droid.org',
  'www.videolan.org', 'www.mozilla.org', 'signal.org', 'k9mail.app',
  'www.keepassdx.com', 'getaegis.app', 'antennapod.org', 'osmand.net',
  'kdeconnect.kde.org', 'syncthing.net', 'termux.dev',
]);
const appsIndexPath = join(dist, 'apps', 'index.html');
if (!existsSync(appsIndexPath)) {
  problems.push('/apps: listing page missing from dist');
} else if (!readFileSync(appsIndexPath, 'utf8').includes('"@type":"ItemList"')) {
  problems.push('/apps: missing ItemList JSON-LD');
}
for (const file of htmlFiles) {
  const page = '/' + file.slice(dist.length + 1).replace(/\\/g, '/');
  if (!/^\/apps\/[^/]+\/index\.html$/.test(page)) continue;
  const raw = readFileSync(file, 'utf8');
  if (!raw.includes('"@type":"SoftwareApplication"')) problems.push(`${page}: missing SoftwareApplication JSON-LD`);
  if (!raw.includes('Only download apps from official sources')) problems.push(`${page}: missing download-safety message`);
  const doc = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  for (const m of doc.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/gi)) {
    const url = m[1];
    if (/\.apk($|[?#])/i.test(url)) {
      problems.push(`${page}: links directly to an APK file — ${url}`);
      continue;
    }
    if (/^https:\/\//i.test(url)) {
      let host = '';
      try { host = new URL(url).hostname; } catch { /* unparseable URL: reported by nothing else, skip */ }
      if (host && !APP_ALLOWED_HOSTS.has(host)) problems.push(`${page}: external link to non-official host ${host} — ${url}`);
    }
  }
}

console.log(`seo-audit: checked ${htmlFiles.length} HTML pages in ${dist}`);
console.log(`seo-audit: ${titles.size} unique titles, ${descriptions.size} unique descriptions`);
if (problems.length) {
  console.log(`seo-audit: ${problems.length} problem(s) found:`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log('seo-audit: clean — no problems found.');
