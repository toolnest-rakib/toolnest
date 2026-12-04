import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../../lib/seo';
import { buildNewsRssXml } from '../../lib/news';

export const prerender = true;

/** RSS 2.0 feed with the 20 most recent ToolNest News articles. */
export const GET: APIRoute = async () => {
  const items = (await getCollection('news'))
    .filter((a: CollectionEntry<'news'>) => !a.data.draft)
    .sort((a: CollectionEntry<'news'>, b: CollectionEntry<'news'>) => +b.data.publishDate - +a.data.publishDate)
    .slice(0, 20)
    .map((a: CollectionEntry<'news'>) => ({
      url: new URL(`/news/${a.id}`, SITE.baseUrl).toString(),
      title: a.data.title,
      description: a.data.description,
      category: a.data.category,
      publishDate: a.data.publishDate,
    }));
  const xml = buildNewsRssXml({
    siteUrl: new URL('/', SITE.baseUrl).toString(),
    title: 'ToolNest News — Health Tips, Food & Lifestyle',
    description:
      'Health tips, healthy food ideas, and practical routines for healthy weight gain and weight loss from ToolNest.',
    items,
  });
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
