import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../lib/seo';
import { buildNewsSitemapXml, isNewsSitemapEligible } from '../lib/news';

export const prerender = true;

/**
 * Google News sitemap, generated at build time. Per Google's rules it may
 * only contain articles published within the last 48 hours, so eligibility
 * is evaluated against the build time; when nothing qualifies the endpoint
 * still emits a valid, empty urlset.
 */
export const GET: APIRoute = async () => {
  const now = new Date();
  const items = (await getCollection('news'))
    .filter((a: CollectionEntry<'news'>) => !a.data.draft && isNewsSitemapEligible(a.data.publishDate, now))
    .sort((a: CollectionEntry<'news'>, b: CollectionEntry<'news'>) => +b.data.publishDate - +a.data.publishDate)
    .map((a: CollectionEntry<'news'>) => ({
      url: new URL(`/news/${a.id}`, SITE.baseUrl).toString(),
      title: a.data.title,
      publishDate: a.data.publishDate,
    }));
  return new Response(buildNewsSitemapXml(items), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
