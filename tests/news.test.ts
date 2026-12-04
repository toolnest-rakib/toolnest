import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isNewsSitemapEligible,
  toRfc822,
  escapeXml,
  buildNewsSitemapXml,
  buildNewsRssXml,
  NEWS_SITEMAP_WINDOW_MS,
} from '../src/lib/news.ts';

const NOW = new Date('2026-12-04T10:00:00.000Z');

test('news sitemap: article published 1 hour ago is eligible', () => {
  assert.equal(isNewsSitemapEligible(new Date(NOW.getTime() - 60 * 60 * 1000), NOW), true);
});

test('news sitemap: article exactly 48h old is eligible', () => {
  assert.equal(isNewsSitemapEligible(new Date(NOW.getTime() - NEWS_SITEMAP_WINDOW_MS), NOW), true);
});

test('news sitemap: article 48h + 1s old is not eligible', () => {
  assert.equal(isNewsSitemapEligible(new Date(NOW.getTime() - NEWS_SITEMAP_WINDOW_MS - 1000), NOW), false);
});

test('news sitemap: future-dated article is not eligible', () => {
  assert.equal(isNewsSitemapEligible(new Date(NOW.getTime() + 60 * 1000), NOW), false);
});

test('toRfc822: formats an RSS pubDate in GMT', () => {
  assert.equal(toRfc822(new Date('2026-12-04T09:30:00+06:00')), 'Fri, 04 Dec 2026 03:30:00 GMT');
});

test('escapeXml: escapes all five XML entities', () => {
  assert.equal(escapeXml(`a & b <c> "d" 'e'`), 'a &amp; b &lt;c&gt; &quot;d&quot; &apos;e&apos;');
});

test('buildNewsSitemapXml: empty list still yields a valid empty urlset', () => {
  const xml = buildNewsSitemapXml([]);
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"'));
  assert.ok(!xml.includes('<url>'));
});

test('buildNewsSitemapXml: includes publication block, ISO date and escaped title', () => {
  const xml = buildNewsSitemapXml([
    { url: 'https://example.com/news/a-b', title: 'Fish & Greens', publishDate: new Date('2026-12-04T03:30:00.000Z') },
  ]);
  assert.ok(xml.includes('<news:name>ToolNest</news:name>'));
  assert.ok(xml.includes('<news:language>en</news:language>'));
  assert.ok(xml.includes('<news:publication_date>2026-12-04T03:30:00.000Z</news:publication_date>'));
  assert.ok(xml.includes('<news:title>Fish &amp; Greens</news:title>'));
});

test('buildNewsRssXml: channel + item with RFC-822 date and category', () => {
  const xml = buildNewsRssXml({
    siteUrl: 'https://example.com/',
    title: 'ToolNest News',
    description: 'Health news',
    items: [
      {
        url: 'https://example.com/news/x',
        title: 'Drink Water',
        description: 'How much & why',
        category: 'Health Tips',
        publishDate: new Date('2026-12-03T12:00:00.000Z'),
      },
    ],
  });
  assert.ok(xml.includes('<rss version="2.0"'));
  assert.ok(xml.includes('<pubDate>Thu, 03 Dec 2026 12:00:00 GMT</pubDate>'));
  assert.ok(xml.includes('<category>Health Tips</category>'));
  assert.ok(xml.includes('<description>How much &amp; why</description>'));
});
