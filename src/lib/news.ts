/**
 * ToolNest News — shared constants and pure helpers for the health-news
 * section. Kept free of Astro imports so the logic can be unit-tested
 * with the Node test runner (see tests/news.test.ts).
 */

export const NEWS_CATEGORIES = [
  'Health Tips',
  'Nutrition',
  'Weight Gain',
  'Weight Loss',
  'Lifestyle',
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export const NEWS_PUBLICATION_NAME = 'ToolNest';
export const NEWS_LANGUAGE = 'en';

/** Google News sitemaps may only list articles published in the last 48 hours. */
export const NEWS_SITEMAP_WINDOW_MS = 48 * 60 * 60 * 1000;

/**
 * True when an article belongs in the Google News sitemap at build time:
 * published within the last 48 hours and not scheduled for the future.
 */
export function isNewsSitemapEligible(publishDate: Date, now: Date): boolean {
  const age = now.getTime() - publishDate.getTime();
  return age >= 0 && age <= NEWS_SITEMAP_WINDOW_MS;
}

/** Format a date as an RFC-822 string, as required by RSS 2.0 pubDate. */
export function toRfc822(date: Date): string {
  return date.toUTCString();
}

/** Escape a string for safe inclusion in XML text or attribute content. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Build the Google News sitemap XML for the given eligible articles. */
export function buildNewsSitemapXml(
  items: { url: string; title: string; publishDate: Date }[],
): string {
  const urls = items
    .map(
      (item) => `  <url>
    <loc>${escapeXml(item.url)}</loc>
    <news:news>
      <news:publication>
        <news:name>${NEWS_PUBLICATION_NAME}</news:name>
        <news:language>${NEWS_LANGUAGE}</news:language>
      </news:publication>
      <news:publication_date>${item.publishDate.toISOString()}</news:publication_date>
      <news:title>${escapeXml(item.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
}

/** Build an RSS 2.0 feed for the latest news articles. */
export function buildNewsRssXml(args: {
  siteUrl: string;
  title: string;
  description: string;
  items: {
    url: string;
    title: string;
    description: string;
    category: string;
    publishDate: Date;
  }[];
}): string {
  const items = args.items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid isPermaLink="true">${escapeXml(item.url)}</guid>
      <pubDate>${toRfc822(item.publishDate)}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(args.title)}</title>
    <link>${escapeXml(args.siteUrl)}</link>
    <description>${escapeXml(args.description)}</description>
    <language>en</language>
    <atom:link href="${escapeXml(args.siteUrl)}news/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}
