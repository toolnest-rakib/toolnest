# ToolNest — Simple Tools. Smarter Work.

Free online tools + guides. Astro 5, TypeScript, Tailwind CSS v4, static output.

## Setup
```bash
npm install
npm run dev     # local dev
npm run check   # astro check (type checking)
npm run build   # static build -> dist/
npm run preview
```

## GitHub
```bash
git init
git add .
git commit -m "Phase 1: foundation"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Cloudflare Pages
- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION=22`
- Production branch: `main`

Replace placeholder site URL `https://toolnest.example.com` in `astro.config.mjs`,
`src/lib/seo.ts` and `public/robots.txt` with the real domain before launch.

## Notes
- `package.json` pins Tailwind CSS to 4.1.18 and adds an npm `overrides` entry for `vite@^6.4.1`, matching the Vite version bundled with Astro 5. Without this, npm resolves Vite 7/8 for Tailwind and `astro check` fails with a Plugin type mismatch.
- `lucide-astro@0.460.0` prints a deprecation warning during install (upstream suggests `@lucide/astro`); it works correctly and is kept per the Phase 1 spec — migration can be considered in a later phase.

## Tools & tests (Phase 3)

All 12 tools run entirely in the browser. Pure logic lives in `src/lib/tools/`
(text, json, percentage, age, units, image helpers), UI components in
`src/components/tools/`, and client scripts in `src/scripts/tools/`.

Run the logic tests with:

```bash
npm test
```

The tests use Node's built-in test runner (`node --test`) with Node 24's native
TypeScript type stripping — no extra test framework dependency. They cover the
percentage calculator (all four modes), the age calculator (including leap-day
and same-day cases), unit conversions (including the binary data-storage
convention: 1 GB = 1024 MB), JSON format/minify/error handling, and text
statistics/case conversion/Flesch scoring.

## Guides & SEO audit (Phase 4)

Guides live as Markdown in `src/content/guides/` (schema in
`src/content.config.ts`: title, description, author, dates, tags,
`relatedTools`, `faqs`). FAQs are stored in frontmatter and rendered as a
section plus FAQPage schema on each article page; article pages also emit
Article and BreadcrumbList JSON-LD, a table of contents, related tools and
related articles. Tool pages link back to their related guide(s) via
`src/data/guide-links.ts`.

After building, run the SEO audit, which crawls `dist/` and fails on missing
or duplicate titles/descriptions, missing canonical/OG/Twitter meta, pages
without exactly one `<h1>`, heading-order skips, images without alt text,
broken internal links, or invalid JSON-LD:

```bash
npm run build
node scripts/seo-audit.mjs
```
