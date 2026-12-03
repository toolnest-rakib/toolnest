# ToolNest — AdSense Readiness Checklist

_Last reviewed: 2026-12-03 (Phase 5). Status: **prepared, not applied.**
ToolNest has no AdSense account, no publisher ID, no ad code and no
ads.txt. Nothing in this phase displays, simulates or promises ads._

> **Honest note:** AdSense approval is entirely Google's decision. Meeting
> every item below improves the application but does **not** guarantee
> approval, and no one can honestly promise a timeline or an outcome.

---

## A. What is ready

### Policy & trust pages (all live in the build, all dated 2026-12-03)
- **Privacy Policy** (`/privacy-policy`) — covers: no accounts; browser-side
  tool processing (files never leave the device); hosting-provider server
  logs; local-storage use; **no analytics currently running** (future
  addition will be disclosed first); Google AdSense section explaining that
  ads may run **only after approval**, that Google/partners may then use
  cookies for personalised ads, and how to opt out
  ([Google Ads Settings](https://adssettings.google.com),
  [aboutads.info/choices](https://www.aboutads.info/choices/)); children's
  privacy (general-audience, **not directed at children under 13**);
  GDPR/CCPA-style rights explained practically (there is almost no personal
  data to access or delete — tool content never reaches us); privacy
  contact route via the Contact page.
- **Cookie & Consent Information** (`/cookies`) — category table:
  strictly-necessary/functional **local storage** (theme choice, recorded
  only when the toggle is used; cookie-consent choice, recorded only when
  Accept/Decline is clicked), advertising cookies (**not used** — future,
  after approval, with consent where required), analytics (**none at
  present**); instructions to clear/block cookies in Chrome/Edge, Firefox
  and Safari.
- **Terms of Use** (`/terms`) — free tools provided "as is", user
  responsibilities, liability limits. **Disclaimer** (`/disclaimer`) —
  general information only, no professional advice, calculator results must
  be verified for important decisions. **About** (`/about`) and **Contact**
  (`/contact`) — substantive and consistent with the policies (the contact
  email is an openly labelled placeholder — see section B).

### Consent flow
- The cookie notice offers **Accept and Decline with equal prominence**
  (identical size/weight buttons), stores the actual choice in
  `toolnest-cookie-consent`, never reappears after a choice (a legacy
  dismissal flag from the earlier notice is also honoured), links to
  `/cookies`, and states plainly that **no advertising or analytics cookies
  are used at present**.
- Verified against the code: the anti-FOUC theme script only **reads**
  local storage on page load; storage is written only on user interaction
  (theme toggle, Accept/Decline click). Nothing non-essential is stored
  before a choice. The disclosures on `/cookies` describe exactly this.

### Ad placements (prepared, all disabled)
- `src/lib/ads.ts` is the single ad config: `ADS_ENABLED = false`,
  `ADSENSE_PUBLISHER_ID = ''`. `AdSlot` renders **nothing** unless a page
  opts in **and** ads are enabled **and** a real publisher ID is set.
  No file hardcodes any ad value; no fake ad or placeholder box exists.
- Prepared positions (render nothing today, verified in `dist`):
  homepage in-content slot between sections (away from the search bar and
  buttons); tool pages below the FAQ section (well away from tool controls
  and download buttons); article pages after the article body, before
  Related Tools/Articles. A mid-article slot was considered and rejected —
  injecting into rendered Markdown risks breaking paragraphs/lists.

### Content volume & quality
- **12 working tools** (image compressor/resizer/converter/cropper, word
  counter, case converter, text analyzer, JSON formatter, QR generator,
  percentage/age/unit calculators) — all functional, browser-side, covered
  by 50 passing automated logic tests.
- **10 original guides**, 1,156–1,347 words each (~12,400 words total):
  compress images, resize images, JPG vs PNG vs WebP, convert to WebP,
  create a QR code, count words, format JSON, calculate percentages,
  calculate age, convert units. Numeric examples in the guides were
  verified against the site's own calculators.
- **37 pages** total, clear navigation (header, footer with all policy
  links, breadcrumbs, categories), working site search.

### Technical / SEO state
- `npm test` 50/50 · `npm run check` 0 errors · production build passes ·
  `scripts/seo-audit.mjs` clean (37 unique titles/descriptions, no broken
  internal links, valid JSON-LD).
- Branded social card: `public/og-default.png` (1200×630, generated from
  `og-default.svg` by `scripts/build-og.mjs`) is wired as the default
  `og:image` / `twitter:image`.
- Prohibited/misleading-content sweep of the built site (Phase 5):
  checked for "guaranteed income", ad-click encouragement, "100%
  accurate", fake testimonials/ratings, fake user counts and similar —
  **none found**. No prohibited content categories (no adult, gambling,
  hacking, copied or scraped content); all text is original.

## B. What is NOT ready — owner decisions & launch steps

1. **Real domain** — the site still uses the placeholder
   `toolnest.example.com` for canonical/OG URLs. Buy/register the real
   domain and update `SITE.baseUrl` in `src/lib/seo.ts`, then rebuild.
2. **HTTPS + live hosting** — deploy to Cloudflare Pages on the real
   domain (HTTPS is automatic there). **Google reviews the live site**, so
   it must be publicly reachable and complete before applying.
3. **Real contact email** — `contact@toolnest.example.com` on the Contact
   page is an explicitly labelled placeholder. Create the real mailbox and
   replace it before launch.
4. **AdSense application** — Rakib applies himself, signed in with his own
   Google account, once the site is live on the real domain. Muse cannot
   and should not apply on his behalf.
5. **After approval only** — paste the real publisher ID into
   `src/lib/ads.ts`, set `ADS_ENABLED = true`, enable the prepared
   `AdSlot` positions page by page, and create `ads.txt` with the exact
   line Google provides. **Never invent an ads.txt entry or publisher ID.**
6. **EEA/UK consent** — before ads serve in the EEA/UK, a Google-certified
   consent management platform (CMP) / Consent Mode setup is required;
   the current notice is an informational storage notice, not a CMP.
7. **Search Console** — verify the real domain in Google Search Console
   and submit the sitemap after launch (supports indexing; separate from
   AdSense).

## C. Phase 5 build stats (2026-12-03)

- Pages: 37 HTML pages · dist size: 984 KB (includes the 53 KB OG PNG)
- Tests: 50/50 passed · Astro check: 0 errors, 0 warnings
- SEO audit: clean · Ad markup in dist: **none** · ads.txt: **absent** (correct)
