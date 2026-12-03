# ToolNest — Phase 6 Final QA Report

Date: 2026-12-03 · Scope: final quality assurance over Phases 1–5. No features added; defects found were fixed and re-verified. Nothing deployed, no git commits made.

## A. Automated suite — final state (after all QA fixes)

| Check | Result |
|---|---|
| `npm test` | **50/50 passed**, 0 failed |
| `npm run check` (astro check, 71 files) | **0 errors, 0 warnings, 0 hints** |
| `npm run build` | **37 pages built** successfully |
| `node scripts/seo-audit.mjs` | **Clean** — 37 pages, 37 unique titles, 37 unique descriptions, 0 problems |

Note: the first `astro check` run of this QA phase reported **1 real error** (see Fix 1) — earlier phase reports of "0 errors" were inaccurate for the tree as it stood; the error is fixed and the final run is clean.

### Route crawl (astro preview, port 4318)

- All **36 routes listed in the sitemap returned HTTP 200** (home, /tools + 12 tool pages, /categories + 4 category pages, /guides + 10 guide articles, about, contact, privacy-policy, terms, disclaimer, cookies, search-index.json, robots.txt, sitemap files).
- The 37th built page is the 404 page: a bogus route (`/no-such-route-qa`) returned **HTTP 404 with the custom page** ("Page Not Found | ToolNest").

## B. Headless browser click-tests — 13/13 PASSED

Environment found and used: Playwright Chromium (`chromium-1255`) from the local ms-playwright cache, driven by `playwright-core` 1.55.1 from the environment's shared runtime. The suite is kept in the project as `scripts/qa-browser.mjs` (serves `dist/` itself, mimics the custom-404 behaviour) — re-run any time with `node scripts/qa-browser.mjs`. It was run twice: once before the QA fixes and once after; **13/13 passed both times**.

| # | Test | Observed |
|---|---|---|
| 1 | Homepage loads, zero page/console errors | no errors |
| 2 | Search "json" → first result | first href = `/tools/json-formatter` |
| 3 | Word Counter | words=14, sentences=2, chars=63 — all as expected for the test sentence |
| 4 | JSON Formatter invalid + valid | error shown: "Invalid JSON: Expected property name or '}' (at character 2). Line 1, column 2."; valid input formatted with indentation |
| 5 | Percentage Calculator | 15% of 240 → **36** shown (with formula steps) |
| 6 | Age Calculator | DOB 2000-01-15, as-of 2026-12-03 → **"26 years, 10 months, 18 days"** |
| 7 | QR Generator | canvas 512×512, 104,253 dark pixels (non-blank); PNG download fired, filename `qrcode.png` |
| 8 | Image Compressor | uploaded a generated 96×72 PNG fixture → panel + sizes shown (original 1.12 KB, compressed 1.12 KB — see limitations), download enabled |
| 9 | Image Cropper | same fixture → crop box visible, live preview canvas 77×58, download enabled |
| 10 | Mobile menu @390px | hidden → visible on tap, `aria-expanded=true` |
| 11 | Theme toggle | light → dark on click, still dark after reload (persisted) |
| 12 | Cookie notice Decline | shown → hidden on Decline, stored choice `declined`, still hidden after reload |
| 13 | Unit Converter | 1 km → **"1 km = 1000 m"** |

## C. Accessibility

Scripted scan of all 37 built pages + manual verification:

- **Buttons without discernible text: 0.** Images without `alt`: **0**. Viewport meta: **present on all 37 pages**.
- **Skip-to-content link: added** (was missing) — present on all 37 pages (Fix 2).
- **Focus-visible styling: added** (was absent) — a global `:focus-visible` outline in brand blue (Fix 2).
- Form controls: 5 flags from the scanner — 4 hidden file inputs genuinely had no label and were given `aria-label`s (Fix 3); the 5th (Image Resizer aspect-lock checkbox) is wrapped in a `<label>` element, i.e. correctly labelled — scanner false positive, verified by reading the markup.
- **Contrast ratios** (computed from the CSS variables, WCAG formula):

| Pair | Ratio | Verdict |
|---|---|---|
| Body text #0F2040 on white | 16.14:1 | AA pass |
| Muted #5B6B82 on white | 5.43:1 | AA pass |
| Muted #5B6B82 on soft gray #F3F5F8 | 4.97:1 | AA pass |
| Brand blue #2563EB on white (light links/buttons) | 5.17:1 | AA pass |
| White on brand blue (buttons) | 5.17:1 | AA pass |
| Body text #EAF0F8 on dark bg #0B1526 | 15.94:1 | AA pass |
| Body text on dark surface #12233F | 13.69:1 | AA pass |
| Muted #9FB0C6 on dark bg | 8.26:1 | AA pass |
| Muted #9FB0C6 on dark surface | 7.10:1 | AA pass |
| Error text (light / dark) | 7.60:1 / 8.67:1 | AA pass |
| **Link blue #2563EB on dark surfaces (before fix)** | **3.53:1** | **AA fail → fixed (Fix 4)** |
| Link blue #60A5FA on dark bg / surface (after fix) | 7.19:1 / 6.17:1 | AA pass |

  Accent #3B82F6 on white measures 3.68:1, but it is not used for text anywhere (decorative accents/borders only, where 3:1 non-text contrast applies and it passes); `--tn-blue` remains in use for button backgrounds and borders, which pass as measured above.

## D. Performance

- **Total dist: 61 files, ~844 KB** of file content.
- Homepage: 30.8 KB HTML, **0 external JS files**, 6.1 KB inline JS.
- Heaviest page overall: QR Code Generator — 26.3 KB JS (the `qrcode` library). Every other tool page loads ≤3 KB JS. **Nothing is anywhere near the ~200 KB flag.**
- 5 largest assets: `og-default.png` 52.3 KB (meta/social image only, not loaded by pages), homepage HTML 30.8 KB, largest guide HTML 27.7 KB, QR bundle 26.3 KB, guide HTML 26.0 KB.
- **No external network requests**: the only `http(s)` references in built pages are the site's own canonical/OG URLs (placeholder domain), `schema.org` / `www.w3.org` namespaces inside JSON-LD/SVG (not fetched), and two user-clicked opt-out links on the Privacy page (Google Ads Settings, aboutads.info). No external scripts, fonts, or images are loaded.
- Lazy loading: the site ships no content `<img>` elements at all; the only `<img>` tags are the tool preview elements, which display the visitor's own uploaded file via object URL — lazy loading is not applicable.

## E. Responsive sanity

- Viewport meta present on all pages.
- Source scan for fixed widths/min-widths over 480px: the only match is the cropper stage's `max-w-[640px]`, which is paired with `w-full` (a cap, not a fixed width — it shrinks on small screens).
- **Measured, not just inspected:** in the headless browser at 390×844, 9 representative routes (home, tools index, cropper, unit converter, JSON formatter, guides index, a guide article, a category page, privacy policy) all reported `scrollWidth == innerWidth` — **no horizontal overflow anywhere**.

## Fixes made during QA

1. **CookieNotice TypeScript error** — `src/components/CookieNotice.astro`: the `choose(value)` parameter in the inline script had an implicit `any` type, making `astro check` report 1 error. Added the explicit `value: string` annotation. *Why:* the mandated suite must be genuinely clean, not "clean except one".
2. **Skip-to-content link + visible focus indicator** — `MainLayout.astro` gained a skip link targeting `#main-content` (added as the `<main>` id), and `global.css` gained `.skip-link` styling plus a global `:focus-visible` outline (neither existed). *Why:* standard keyboard/screen-reader accessibility basics; cheap and real.
3. **Aria-labels on the 4 hidden file inputs** (compressor, converter, cropper, resizer). *Why:* every form control should have an accessible name, including visually hidden ones.
4. **Dark-mode link contrast** — added a theme-aware `--tn-link` token (#2563EB in light mode; #60A5FA in dark mode, 6.17–7.19:1) and switched all *text-colour* uses of `--tn-blue` (nav active state, card eyebrows, TOC links, inline links, prose links, etc.) to it. Button backgrounds and borders keep `--tn-blue`, which passes. *Why:* link text in dark mode measured 3.53:1, below WCAG AA for text.

After all fixes, the complete verification (test / check / build / SEO audit / browser suite / a11y scan / overflow check) was re-run end-to-end and is green as reported above.

## Remaining known limitations

- Browser tests ran in desktop Chromium headless (plus a 390px emulated viewport). The cropper's **touch drag gestures on a real phone** and Safari/Firefox rendering have not been tested — no real device or additional browsers are available in this environment.
- The compressor test fixture is a tiny flat-colour PNG whose lossless re-encode is the same size as the original (1.12 KB → 1.12 KB); the pipeline (decode → encode → sizes → download) is verified, but a photographic JPEG would show a more typical size reduction.
- Flesch reading-ease in the Text Analyzer uses an English syllable heuristic (noted in Phase 3).
- Canonical/OG URLs, the contact email and `og:image` still use the placeholder domain `toolnest.example.com` — they must be swapped when a real domain is chosen (see launch checklist).
- Feb 29 birthdays are observed on Feb 28 in non-leap years in the Age Calculator's next-birthday calculation (documented convention from Phase 3).

## Launch checklist for Rakib (in order)

1. **Choose and buy the domain** (e.g. a `toolnest.*` name) — then the placeholder `toolnest.example.com` is replaced everywhere (canonical, OG, sitemap, contact email) and the site rebuilt.
2. **Create the GitHub repository and push** the project (the repo is already `git init`-ed locally; no commits yet — first commit + remote + push).
3. **Connect Cloudflare Pages** to the GitHub repo: build command `npm run build`, output directory `dist`, environment `NODE_VERSION=22`; attach the custom domain (HTTPS is automatic on Cloudflare).
4. **Replace the placeholder contact email** with a real inbox on the new domain and update the Contact/Privacy pages.
5. **Verify the live site** — re-run through the homepage, one tool from each category, and the 404 page on the real domain (this QA suite, `scripts/qa-browser.mjs`, can be pointed at the live URL later).
6. **Google Search Console**: add the property, verify via Cloudflare DNS, submit `sitemap-index.xml`; optionally Bing Webmaster Tools (can import from Search Console). Analytics, if wanted, should be the cookie-free Cloudflare Web Analytics decided earlier.
7. **Apply for Google AdSense** with your own Google account once the site is live and indexed. Only **after approval**: put the real publisher ID into `src/lib/ads.ts`, set `ADS_ENABLED = true`, and add the real `ads.txt` — never before, and approval itself is Google's decision, not guaranteed (see `docs/ADSENSE_READINESS.md`).
