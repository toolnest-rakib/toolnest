# ToolNest v4 — Free Apps Directory Report

Date: 4 December 2026 · Base: v3 with News (commit e3d5bf5) · Status: **complete, all checks green, changes left uncommitted for review**

Context: a mod-APK section was declined (piracy). Rakib accepted the lawful alternative built here: a directory of genuinely free and open source Android apps with **official download links only**. ToolNest hosts no APK files, and no page links to any APK mirror, mod or "premium unlocked" site — this is enforced by unit tests, by the SEO audit, and by a browser QA test (see §4).

---

## 1. Apps data

Typed registry in `src/data/apps.ts` (same pattern as `src/data/tools.ts`), pure helpers in `src/lib/apps.ts` (same pattern as `src/lib/news.ts`). Each app has: name, slug, tagline, two original description paragraphs, category, licence label ("Open Source" for all 12) + specific licence name, 3–4 key features, official links, search keywords, and where needed an honest install note.

| # | App | Category | Licence | Official link domains used |
| --- | --- | --- | --- | --- |
| 1 | F-Droid | App Stores | GPL-3.0 | f-droid.org (store page + official site) |
| 2 | VLC | Media | GPL-2.0 / LGPL-2.1 | play.google.com · f-droid.org · videolan.org |
| 3 | Firefox | Browsers & Privacy | MPL-2.0 | play.google.com · f-droid.org · mozilla.org |
| 4 | Signal | Communication | GPL-3.0 | play.google.com · signal.org |
| 5 | Thunderbird Mail (K-9) | Communication | Apache-2.0 | play.google.com · f-droid.org · k9mail.app |
| 6 | KeePassDX | Browsers & Privacy | GPL-3.0 | play.google.com · f-droid.org · keepassdx.com |
| 7 | AntennaPod | Media | GPL-3.0 | play.google.com · f-droid.org · antennapod.org |
| 8 | Aegis Authenticator | Utilities | GPL-3.0 | play.google.com · f-droid.org · getaegis.app |
| 9 | OsmAnd | Utilities | GPL-3.0 | play.google.com · f-droid.org · osmand.net |
| 10 | KDE Connect | Productivity | GPL-2.0 / GPL-3.0 | play.google.com · f-droid.org · kdeconnect.kde.org |
| 11 | Syncthing | Utilities | MPL-2.0 | f-droid.org (Syncthing-Fork) · syncthing.net |
| 12 | Termux | Productivity | GPL-3.0 | f-droid.org · termux.dev |

Package IDs used for Play/F-Droid URLs are the apps' well-known real ones (e.g. `org.videolan.vlc`, `com.fsck.k9`, `de.danoeh.antennapod`). Verified live on f-droid.org during this task: Fennec F-Droid (`org.mozilla.fennec_fdroid`, MPL-2.0), K-9 Mail (`com.fsck.k9`, Apache-2.0), OsmAnd~ (`net.osmand.plus`), Termux (`com.termux`, GPL-3.0), and both Syncthing packages (see unverified notes in §5).

## 2. Routes (build total 44 → 57 pages)

| Route | What it does |
| --- | --- |
| `/apps` | Listing: hero band with the safety message, category filter chips (same client-side pattern as /news and /tools), 12 app cards with styled initial-letter tiles in the brand palette (no official icons/logos are used anywhere), ItemList JSON-LD, and a "Why we only link to official sources" section explaining the mod-APK malware risk |
| `/apps/[slug]` ×12 | Detail page: monogram tile + name + tagline, Open Source/Free/Android badges, two-paragraph description, key features, facts strip (Price Free · Licence · Platform), official download buttons (`rel="nofollow noopener noreferrer"`, `target="_blank"`), install note where relevant, a "Stay safe" box carrying the exact safety message, related apps (same category first), SoftwareApplication JSON-LD with `offers.price = 0`, plus BreadcrumbList JSON-LD |

The safety message — *"Only download apps from official sources — modded APKs can contain malware and steal your data."* — appears on the listing hero, in every detail page's safety box, and is asserted by tests and the audit.

## 3. Integration

- **Header:** nav is now Home · Tools · Guides · News · **Free Apps** · About · Contact (Categories removed from the header; it remains in the footer column, the homepage category section and the Tools page filters). Mobile menu uses the same link list and still works (QA test 10).
- **Footer:** "Free Apps" link added to the Company column.
- **Homepage:** "Featured Free Apps" strip (F-Droid, VLC, Firefox, Signal) directly after the Latest Health News section, with a link to /apps.
- **Search:** `search-index.json` now includes the 12 apps with `type: "app"` (index totals: 12 tools + 6 news + 12 apps); `SearchItem` type extended; SearchBar empty-state copy now mentions apps. Searching "firefox" returns the app page first (QA test 20).
- **Sitemap/robots:** the @astrojs/sitemap plugin picks up `/apps` and all 12 detail URLs automatically — verified in `dist/sitemap-0.xml`. No robots.txt change was needed.

## 4. Verification results

| Check | Result |
| --- | --- |
| `npm run check` | **0 errors, 0 warnings, 0 hints** (84 files) |
| `npm test` | **71/71 pass** — the original 59 plus 12 new tests in `tests/apps.test.ts`: registry integrity (12 apps, unique slugs, known categories, 2 paragraphs, 3–4 features, ≥2 official links each), **every registry link passes the allowed-host check**, Play/F-Droid URL shapes, rejection of mirror/mod hosts, plain HTTP and direct `.apk` URLs, link ordering, related-apps logic, both JSON-LD builders, and the exact safety-message wording |
| `npm run build` | **57 pages** built successfully |
| `node scripts/seo-audit.mjs` | **Clean** — 57 pages, 57 unique titles/descriptions. Audit extended with a Free Apps section: listing must contain ItemList JSON-LD; every detail page must contain SoftwareApplication JSON-LD and the safety message; **every anchor on a detail page must point to an allow-listed official host** (play.google.com, f-droid.org, or one of the 11 official site domains) and no link may be a direct `.apk` file |
| `node scripts/qa-browser.mjs` | **20/20 pass** — the original 17 flows plus: (18) /apps renders 12 cards and the Media filter isolates exactly the 2 Media apps, (19) the VLC detail page has exactly 3 download links, all on allowed hosts, all with `rel="nofollow"`, safety box visible with the required wording, SoftwareApplication JSON-LD present, (20) header search for "firefox" returns `/apps/firefox` first |
| Ads / cookies | `src/lib/ads.ts` untouched (verified: no diff); cookie behaviour unchanged (QA test 12) |
| APK files | None exist in `public/` or `dist/` (verified by filesystem scan) |

## 5. Notes / unverified items (explicit)

- **Page count is 57, not 58.** 44 existing + 1 listing + 12 detail pages = 57. The brief's estimate of 58 appears to be an off-by-one; no page is missing.
- **Google Play URLs were not fetched live.** Play Store pages are JavaScript-heavy and could not be verified with the text-fetch tool in this environment. The Play URLs use the apps' long-standing, well-known package IDs (listed in §1), and the URL *shape* is enforced by unit test. If any single Play listing has moved, the F-Droid and official-site links on the same page still work.
- **Syncthing:** the original Android app (`com.nutomic.syncthingandroid`) was discontinued in December 2024 and removed from Google Play — verified on its F-Droid page, which recommends the fork. The directory therefore links F-Droid's page for **Syncthing-Fork** (`com.github.catfriend1.syncthingandroid`, MPL-2.0) plus syncthing.net, includes **no Play link**, and the detail page explains this in its install note.
- **Signal has no F-Droid link** — Signal does not distribute through F-Droid; its page links Google Play and signal.org only, with a note saying so.
- **Termux has no Play link** — the Termux team recommends the F-Droid build; the page links F-Droid and termux.dev, with a note.
- **Thunderbird Mail (K-9):** one app, mid-rebrand. The Play/F-Droid package is still `com.fsck.k9` (verified live on F-Droid: "K-9 Mail", Apache-2.0, website k9mail.app); the page names both brands and explains the situation in its install note.
- **Firefox on F-Droid** is "Fennec F-Droid" (`org.mozilla.fennec_fdroid`, verified live) — Mozilla's Firefox build for F-Droid; the page's install note explains this.
- **OsmAnd on F-Droid** is "OsmAnd~" (`net.osmand.plus`, verified live) — the full build with unlimited map downloads; noted on the page. F-Droid flags some OsmAnd anti-features (a non-commercial licence on some artwork/voices); the app code itself is GPL-3.0, so the "Open Source" label stands, but the copy avoids claiming every asset is free.
- Canonical/OG URLs still use the `toolnest.example.com` placeholder, as in v2/v3, until the real domain is connected.
- Changes are **uncommitted** in the working tree (8 modified, 6 new paths) for review, as instructed.
