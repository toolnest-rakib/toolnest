# ToolNest v3 — News System + Design Polish Report

Date: 4 December 2026 · Base: Redesign v2 (commit a89ac80) · Status: **complete, all checks green, changes left uncommitted for review**

Rakib's second design-board set was reviewed (all 6 boards) before work began. The boards' consistent article pattern — title block, cover image, table of contents, related items — now applies to both guides and news, and the All Tools header gained the boards' toolbox visual.

---

## 1. News system

**Content collection `news`** (`src/content.config.ts`, files in `src/content/news/`):
schema = title, description, category (enum: Health Tips · Nutrition · Weight Gain · Weight Loss · Lifestyle), publishDate, updatedDate (optional), cover, author (default "ToolNest Team"), tags, draft (default false), disclaimer (default true).

**Routes added (7 new pages, build total 37 → 44):**

| Route | What it does |
| --- | --- |
| `/news` | Listing: hero band, category filter chips (client-side, same pattern as /tools), article cards with covers + category badge, newest first, drafts excluded, RSS link in hero |
| `/news/[slug]` ×6 | Article page via the shared ArticleLayout: title block, byline, cover, TOC sidebar (desktop), NewsArticle JSON-LD + BreadcrumbList, 4 share anchors (X, Facebook, WhatsApp, LinkedIn), related health news (same-category first), health disclaimer box at the end of every article (general information only, not medical advice, consult a professional) |
| `/news-sitemap.xml` | Google News sitemap endpoint (see below) |
| `/news/rss.xml` | RSS 2.0 feed, latest 20 articles (6 at launch) |

**Google News sitemap** — generated at build time from the collection (`src/lib/news.ts` + `src/pages/news-sitemap.xml.ts`). Standard format: `news:news` entries with publication name "ToolNest", language `en`, ISO `news:publication_date`, `news:title`. Only articles ≤ 48 h old at build time are included (Google's rule); future-dated and draft items are excluded, and if nothing qualifies it emits a valid empty urlset (unit-tested). At this build, **all 6 seed articles qualify** (verified in dist output). Also referenced from `robots.txt` alongside the main sitemap.

**Main sitemap** — the @astrojs/sitemap plugin picks up `/news` and all 6 article URLs automatically (verified in `dist/sitemap-0.xml`); no config change was needed.

**Navigation & discovery:**
- Header: "News" added between Guides and About (desktop + mobile menus).
- Footer: "Health News" link added to the Company column.
- Homepage: new **"Latest Health News"** section (3 newest news cards with covers) directly after the Latest Articles (guides) section.
- Search: `search-index.json` now also indexes news articles with `type: "news"` (tools carry `type: "tool"`); the header search finds them and labels them "News · \<Category\>". SearchBar empty-state copy updated accordingly.

**SEO:** news pages flow through the same meta builder; each article's canonical/OG/Twitter image is its own cover. `scripts/seo-audit.mjs` was extended with explicit news checks: news-sitemap presence + namespace + 48-hour window validation of every entry, RSS presence/format/items, and per-article presence of NewsArticle JSON-LD and the disclaimer box. Audit is clean on all 44 pages (44 unique titles, 44 unique descriptions).

## 2. Seed articles (all original, general-wellness only — no disease/treatment claims)

| # | Title | Category | Publish date (+06:00) | Words |
| --- | --- | --- | --- | --- |
| 1 | 10 Simple Daily Habits for Better Health | Health Tips | 4 Dec 2026, 09:30 | 813 |
| 2 | Healthy Breakfast Ideas to Start Your Day Right | Nutrition | 4 Dec 2026, 07:15 | 718 |
| 3 | A Beginner's Guide to Protein-Rich Foods | Nutrition | 3 Dec 2026, 18:00 | 743 |
| 4 | Healthy Weight Gain: A Practical Food Routine | Weight Gain | 3 Dec 2026, 09:00 | 713 |
| 5 | A Simple 7-Day Routine for Healthy Weight Loss | Weight Loss | 2 Dec 2026, 21:30 | 753 |
| 6 | How Much Water Should You Drink Each Day? | Health Tips | 2 Dec 2026, 18:45 | 772 |

The weight-gain and weight-loss articles contain the requested routine tables; the weight-loss plan is explicitly sustainable (modest deficit, no crash dieting) and both carry professional-consult guidance, in addition to the site-wide disclaimer box rendered on every article.

**Cover images** — one original generated image per article, 1280×720 JPEG, in `public/images/news/`: daily-habits-better-health.jpg (146 KB), healthy-breakfast-ideas.jpg (183 KB), protein-rich-foods-guide.jpg (179 KB), healthy-weight-gain-routine.jpg (172 KB), weight-loss-routine.jpg (126 KB), how-much-water-each-day.jpg (88 KB). All under the 200 KB target; no hotlinked or stock images.

## 3. Design polish (v2 kept as base)

- **All Tools page:** hero is now a two-column band with a generated toolbox illustration (`public/images/tools-hero.jpg`, 106 KB) on desktop, matching the boards.
- **Tool pages:** the header band gains a side visual panel — tools with a matching guide cover reuse it (image tools, word counter, text analyzer, JSON, QR, percentage, age, unit converter); case-converter gets a large icon panel instead of an unrelated photo, per the brief's "don't force images" rule. Panel hides on small screens; tool logic untouched.
- **Article pages (guides AND news):** ArticleLayout restructured to the board layout — title block, cover, and the table of contents moved into a sticky right sidebar on desktop (stacked above the body on mobile). Guides output is otherwise unchanged (same related tools/articles, FAQs); JSON-LD `datePublished`/`dateModified` now use full ISO timestamps and include the cover image.
- **404:** robot kept as-is. Dark mode: all new markup uses the existing `--tn-*` variables; theme toggle/persistence re-verified by QA test 11.

## 4. Verification results

| Check | Result |
| --- | --- |
| `npm run check` | **0 errors, 0 warnings** (78 files) |
| `npm test` | **59/59 pass** — the original 50 plus 9 new tests for the news utilities in `tests/news.test.ts` (48-h sitemap window boundaries, RFC-822 dates, XML escaping, sitemap/RSS builders) |
| `npm run build` | **44 pages** built successfully |
| `node scripts/seo-audit.mjs` | **Clean** — 44 pages, 44 unique titles/descriptions, news checks pass |
| `node scripts/qa-browser.mjs` | **17/17 pass** — the original 13 flows plus 4 new news tests: (14) listing shows 6 cards and the Nutrition filter isolates exactly 2, (15) article page shows the disclaimer, NewsArticle JSON-LD and 4 share links, (16) header search for "protein" returns the news article first, (17) `/news-sitemap.xml` (6 entries) and `/news/rss.xml` (6 items) serve valid XML. One intermediate run showed 16/17 with a single transient failure; three subsequent full runs were 17/17. |
| Ads / cookies | `src/lib/ads.ts` untouched (ads still disabled); cookie notice behaviour unchanged (QA test 12) |

## 5. Notes / not done

- The site URL in config remains the placeholder `https://toolnest.example.com` (as in v2), so canonicals, the news sitemap and RSS currently use it; swap once the real domain is connected.
- News sitemap eligibility is evaluated at build time: as articles age past 48 h they drop out of `/news-sitemap.xml` automatically on the next build — expected Google News behaviour, not a bug. Publishing new articles regularly (the point of the section) keeps it populated.
- No newsletter/backend features were added; the RSS feed is the subscription mechanism.
- Changes are **uncommitted** in the working tree (21 modified/new paths) for review, as instructed.
