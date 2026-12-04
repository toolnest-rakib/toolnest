/**
 * ToolNest Phase 6 — headless browser QA.
 *
 * Serves dist/ locally and drives the cached Playwright Chromium through
 * real user flows for every interactive feature. Run: node scripts/qa-browser.mjs
 * Requires playwright-core (resolved from the environment's shared runtime)
 * and a Chromium binary (PLAYWRIGHT_CHROMIUM_PATH or the ms-playwright cache).
 * Exits non-zero if any test fails.
 */
import { createServer } from 'node:http';
import { readFile, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const PORT = 4319;
const BASE = `http://127.0.0.1:${PORT}`;

const PW_CANDIDATES = [
  '/opt/muse/assets/spaces/ts-runtime/dist/node_modules/playwright-core/index.mjs',
  '/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright-core/index.mjs',
];
const pwPath = PW_CANDIDATES.find((p) => existsSync(p));
if (!pwPath) { console.error('FAIL: playwright-core not found in shared runtime paths'); process.exit(2); }
const { chromium } = await import(pwPath);

const CHROME_CANDIDATES = [
  process.env.PLAYWRIGHT_CHROMIUM_PATH,
  `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
  `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`,
].filter(Boolean);
const chromePath = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chromePath) { console.error('FAIL: no Chromium binary found'); process.exit(2); }

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.txt': 'text/plain', '.xml': 'application/xml', '.ico': 'image/x-icon' };
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, BASE).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = normalize(join(DIST, p));
    if (!file.startsWith(DIST)) throw new Error('traversal');
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    try {
      const data = await readFile(join(DIST, '404.html'));
      res.writeHead(404, { 'content-type': 'text/html' });
      res.end(data);
    } catch { res.writeHead(404); res.end('not found'); }
  }
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const results = [];
const record = (name, pass, observed) => {
  results.push({ name, pass, observed });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}  —  ${observed}`);
};

const browser = await chromium.launch({ executablePath: chromePath, args: ['--no-sandbox'] });
try {
  // ---- shared desktop page with error collection ----
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });

  // 1. Homepage loads clean
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  record('1. Homepage loads, zero page/console errors', errors.length === 0, errors.length ? errors.join(' | ') : 'no errors');

  // 2. Search
  await page.fill('#tool-search', 'json');
  await page.waitForSelector('#tool-search-results a[data-search-link]', { timeout: 5000 });
  const firstHref = await page.getAttribute('#tool-search-results a[data-search-link]', 'href');
  record('2. Search "json" → first result', firstHref === '/tools/json-formatter', `first href = ${firstHref}`);

  // 3. Word Counter
  await page.goto(BASE + '/tools/word-counter/', { waitUntil: 'networkidle' });
  const sentence = 'The quick brown fox jumps over the lazy dog. It is a sunny day!';
  await page.fill('#wc-input', sentence);
  const wcWords = await page.textContent('#wc-words');
  const wcSent = await page.textContent('#wc-sentences');
  const wcChars = await page.textContent('#wc-chars');
  record('3. Word Counter counts', wcWords === '14' && wcSent === '2' && wcChars === String(sentence.length),
    `words=${wcWords} (exp 14), sentences=${wcSent} (exp 2), chars=${wcChars} (exp ${sentence.length})`);

  // 4. JSON Formatter
  await page.goto(BASE + '/tools/json-formatter/', { waitUntil: 'networkidle' });
  await page.fill('#jf-input', '{invalid json');
  await page.click('#jf-format');
  const jfErrVisible = await page.isVisible('#jf-error');
  const jfErrText = (await page.textContent('#jf-error')) ?? '';
  await page.fill('#jf-input', '{"b":1,"a":[1,2]}');
  await page.click('#jf-format');
  const jfOut = (await page.textContent('#jf-output')) ?? '';
  record('4. JSON Formatter error + format', jfErrVisible && jfErrText.includes('Invalid JSON') && jfOut.includes('"b": 1') && jfOut.includes('\n'),
    `error="${jfErrText.trim().slice(0, 80)}", output starts "${jfOut.trim().slice(0, 30).replace(/\n/g, '\\n')}"`);

  // 5. Percentage Calculator
  await page.goto(BASE + '/tools/percentage-calculator/', { waitUntil: 'networkidle' });
  await page.fill('#pc-a-x', '15');
  await page.fill('#pc-a-y', '240');
  await page.click('#pc-a-btn');
  const pcText = (await page.textContent('#pc-a-result')) ?? '';
  record('5. Percentage: 15% of 240 = 36', pcText.includes('36'), `result = "${pcText.trim().slice(0, 60)}"`);

  // 6. Age Calculator
  await page.goto(BASE + '/tools/age-calculator/', { waitUntil: 'networkidle' });
  await page.fill('#ac-dob', '2000-01-15');
  await page.fill('#ac-asof', '2026-12-03');
  await page.click('#ac-btn');
  const acAge = (await page.textContent('#ac-age')) ?? '';
  record('6. Age: 2000-01-15 → 2026-12-03', acAge.includes('26 years, 10 months, 18 days'), `age = "${acAge.trim()}"`);

  // 13. Unit Converter
  await page.goto(BASE + '/tools/unit-converter/', { waitUntil: 'networkidle' });
  await page.selectOption('#uc-from', 'km');
  await page.selectOption('#uc-to', 'm');
  await page.fill('#uc-input', '1');
  const ucText = (await page.textContent('#uc-result')) ?? '';
  record('13. Unit Converter: 1 km = 1000 m', /=\s*1,?000\s*m/.test(ucText), `result = "${ucText.trim()}"`);

  // 7. QR Generator (+ real download)
  await page.goto(BASE + '/tools/qr-code-generator/', { waitUntil: 'networkidle' });
  await page.fill('#qr-input', 'https://example.com/toolnest-qa');
  await page.waitForFunction(() => {
    const c = document.querySelector('#qr-canvas');
    return c && !c.hidden;
  }, { timeout: 5000 });
  const qrPixels = await page.evaluate(() => {
    const c = document.querySelector('#qr-canvas');
    const g = c.getContext('2d');
    const d = g.getImageData(0, 0, c.width, c.height).data;
    let nonBg = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i] < 100 && d[i + 1] < 100 && d[i + 2] < 100) nonBg++; }
    return { w: c.width, h: c.height, darkPixels: nonBg };
  });
  const dlPromise = page.waitForEvent('download', { timeout: 5000 }).catch(() => null);
  await page.click('#qr-download-png');
  const dl = await dlPromise;
  record('7. QR Generator renders + PNG download', qrPixels.darkPixels > 500 && dl !== null,
    `canvas ${qrPixels.w}x${qrPixels.h}, dark pixels=${qrPixels.darkPixels}, download=${dl ? await dl.suggestedFilename() : 'NONE'}`);

  // 14. News listing + category filter
  await page.goto(BASE + '/news/', { waitUntil: 'networkidle' });
  const newsCards = await page.locator('[data-news-card]').count();
  await page.click('[data-news-filter][data-category="Nutrition"]');
  const visibleNews = await page.locator('[data-news-card]:visible').count();
  const visibleCats = await page.locator('[data-news-card]:visible').evaluateAll((els) => [...new Set(els.map((e) => e.dataset.category))]);
  record('14. News listing + Nutrition filter', newsCards === 6 && visibleNews === 2 && visibleCats.length === 1 && visibleCats[0] === 'Nutrition',
    `cards=${newsCards}, after filter visible=${visibleNews}, categories=${JSON.stringify(visibleCats)}`);

  // 15. News article: disclaimer + NewsArticle schema + share links
  await page.goto(BASE + '/news/protein-rich-foods-guide/', { waitUntil: 'networkidle' });
  const disclaimerVisible = await page.locator('aside[aria-label="Health disclaimer"]').isVisible();
  const ldTypes = await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent)['@type']; } catch { return 'INVALID'; } }));
  const shareCount = await page.locator('a[aria-label^="Share on"]').count();
  record('15. News article disclaimer + NewsArticle JSON-LD + share links', disclaimerVisible && ldTypes.includes('NewsArticle') && shareCount === 4,
    `disclaimer=${disclaimerVisible}, ld types=${JSON.stringify(ldTypes)}, share links=${shareCount}`);

  // 16. Search finds news articles
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.fill('#tool-search', 'protein');
  await page.waitForSelector('#tool-search-results a[data-search-link]', { timeout: 5000 });
  const newsHref = await page.getAttribute('#tool-search-results a[data-search-link]', 'href');
  record('16. Search "protein" → news article first', newsHref === '/news/protein-rich-foods-guide', `first href = ${newsHref}`);

  // 17. News sitemap + RSS endpoints serve valid XML
  const smRes = await page.request.get(BASE + '/news-sitemap.xml');
  const smText = await smRes.text();
  const rssRes = await page.request.get(BASE + '/news/rss.xml');
  const rssText = await rssRes.text();
  record('17. News sitemap + RSS XML served', smRes.ok() && smText.includes('xmlns:news') && rssRes.ok() && rssText.includes('<rss version="2.0"') && rssText.includes('<item>'),
    `sitemap status=${smRes.status()}, news entries=${(smText.match(/<news:news>/g) ?? []).length}, rss status=${rssRes.status()}, rss items=${(rssText.match(/<item>/g) ?? []).length}`);

  // 18. Free Apps listing + category filter
  await page.goto(BASE + '/apps/', { waitUntil: 'networkidle' });
  const appCards = await page.locator('[data-app-card]').count();
  await page.click('[data-app-filter][data-category="Media"]');
  const visibleApps = await page.locator('[data-app-card]:visible').count();
  const visibleAppCats = await page.locator('[data-app-card]:visible').evaluateAll((els) => [...new Set(els.map((e) => e.dataset.category))]);
  record('18. Free Apps listing + Media filter', appCards === 12 && visibleApps === 2 && visibleAppCats.length === 1 && visibleAppCats[0] === 'Media',
    `cards=${appCards}, after filter visible=${visibleApps}, categories=${JSON.stringify(visibleAppCats)}`);

  // 19. App detail: official download links only + safety box + schema
  await page.goto(BASE + '/apps/vlc/', { waitUntil: 'networkidle' });
  const dlInfo = await page.evaluate(() => {
    const allowed = new Set(['play.google.com', 'f-droid.org', 'www.videolan.org', 'www.mozilla.org', 'signal.org', 'k9mail.app', 'www.keepassdx.com', 'getaegis.app', 'antennapod.org', 'osmand.net', 'kdeconnect.kde.org', 'syncthing.net', 'termux.dev']);
    const links = [...document.querySelectorAll('a[data-download-link]')];
    return {
      count: links.length,
      badHosts: links.map((a) => new URL(a.href).hostname).filter((h) => !allowed.has(h)),
      relsOk: links.every((a) => (a.getAttribute('rel') ?? '').includes('nofollow')),
    };
  });
  const safetyVisible = await page.locator('aside[aria-label="Download safety"]').isVisible();
  const safetyText = (await page.textContent('aside[aria-label="Download safety"]')) ?? '';
  const appLdTypes = await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent)['@type']; } catch { return 'INVALID'; } }));
  record('19. VLC page: official links only + safety box + SoftwareApplication LD',
    dlInfo.count === 3 && dlInfo.badHosts.length === 0 && dlInfo.relsOk && safetyVisible && safetyText.includes('modded APKs can contain malware') && appLdTypes.includes('SoftwareApplication'),
    `links=${dlInfo.count}, bad hosts=${JSON.stringify(dlInfo.badHosts)}, rel ok=${dlInfo.relsOk}, safety=${safetyVisible}, ld=${JSON.stringify(appLdTypes)}`);

  // 20. Search finds free apps
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.fill('#tool-search', 'firefox');
  await page.waitForSelector('#tool-search-results a[data-search-link]', { timeout: 5000 });
  const appHref = await page.getAttribute('#tool-search-results a[data-search-link]', 'href');
  record('20. Search "firefox" → app page first', appHref === '/apps/firefox', `first href = ${appHref}`);

  // ---- fixture PNG generated in-browser ----
  const fixturePage = await ctx.newPage();
  await fixturePage.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  const pngB64 = await fixturePage.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 96; c.height = 72;
    const g = c.getContext('2d');
    g.fillStyle = '#c0392b'; g.fillRect(0, 0, 48, 72);
    g.fillStyle = '#2471a3'; g.fillRect(48, 0, 48, 72);
    g.fillStyle = '#f9e79f'; g.beginPath(); g.arc(48, 36, 14, 0, Math.PI * 2); g.fill();
    return c.toDataURL('image/png').split(',')[1];
  });
  const fixturePath = '/tmp/toolnest-qa-fixture.png';
  await writeFile(fixturePath, Buffer.from(pngB64, 'base64'));
  await fixturePage.close();

  // 8. Image Compressor
  await page.goto(BASE + '/tools/image-compressor/', { waitUntil: 'networkidle' });
  await page.setInputFiles('#ic-file', fixturePath);
  await page.waitForFunction(() => !document.querySelector('#ic-panel').hidden, { timeout: 8000 });
  await page.waitForFunction(() => !document.querySelector('#ic-download').disabled, { timeout: 8000 });
  const icOrig = (await page.textContent('#ic-original-size')) ?? '';
  const icRes = (await page.textContent('#ic-result-size')) ?? '';
  record('8. Image Compressor processes upload', icOrig.trim().length > 0 && icRes.trim().length > 0,
    `original="${icOrig.trim()}", compressed="${icRes.trim()}"`);

  // 9. Image Cropper
  await page.goto(BASE + '/tools/image-cropper/', { waitUntil: 'networkidle' });
  await page.setInputFiles('#ix-file', fixturePath);
  await page.waitForFunction(() => !document.querySelector('#ix-panel').hidden, { timeout: 8000 });
  const ixBoxVisible = await page.isVisible('#ix-box');
  const ixPreview = await page.evaluate(() => {
    const p = document.querySelector('#ix-preview');
    return p ? { tag: p.tagName, w: p.width ?? p.clientWidth, h: p.height ?? p.clientHeight } : null;
  });
  const ixDlEnabled = await page.evaluate(() => { const b = document.querySelector('#ix-download'); return !!b && !b.disabled; });
  record('9. Image Cropper shows crop UI + preview', ixBoxVisible && ixPreview !== null && ixDlEnabled,
    `crop box visible=${ixBoxVisible}, preview=${JSON.stringify(ixPreview)}, download enabled=${ixDlEnabled}`);

  // 11. Theme toggle persists
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.click('#theme-toggle');
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.reload({ waitUntil: 'networkidle' });
  const persisted = await page.evaluate(() => document.documentElement.dataset.theme);
  record('11. Theme toggle flips + persists', before !== after && persisted === after,
    `before=${before}, after toggle=${after}, after reload=${persisted}`);
  await ctx.close();

  // 12. Cookie notice (fresh context)
  const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE + '/', { waitUntil: 'networkidle' });
  const noticeShown = await p2.isVisible('#cookie-notice');
  await p2.click('#cookie-decline');
  const afterDecline = await p2.isVisible('#cookie-notice');
  const stored = await p2.evaluate(() => localStorage.getItem('toolnest-cookie-consent'));
  await p2.reload({ waitUntil: 'networkidle' });
  const afterReload = await p2.isVisible('#cookie-notice');
  record('12. Cookie Decline hides + persists', noticeShown && !afterDecline && stored === 'declined' && !afterReload,
    `shown=${noticeShown}, after decline visible=${afterDecline}, stored=${stored}, after reload visible=${afterReload}`);
  await ctx2.close();

  // 10. Mobile menu (phone viewport)
  const ctx3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p3 = await ctx3.newPage();
  await p3.goto(BASE + '/', { waitUntil: 'networkidle' });
  const menuBefore = await p3.isVisible('#mobile-menu');
  await p3.click('#mobile-menu-button');
  const menuAfter = await p3.isVisible('#mobile-menu');
  const expanded = await p3.getAttribute('#mobile-menu-button', 'aria-expanded');
  record('10. Mobile menu toggles at 390px', !menuBefore && menuAfter && expanded === 'true',
    `before visible=${menuBefore}, after visible=${menuAfter}, aria-expanded=${expanded}`);
  await ctx3.close();
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} browser tests passed`);
process.exit(failed.length ? 1 : 0);
