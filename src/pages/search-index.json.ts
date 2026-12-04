import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { tools } from '../data/tools';
import { getCategory } from '../data/categories';
import { apps } from '../data/apps';

export const prerender = true;

export const GET: APIRoute = async () => {
  const toolItems = tools.map((t) => ({
    type: 'tool' as const,
    slug: t.slug,
    name: t.name,
    category: t.category,
    categoryName: getCategory(t.category)?.name ?? t.category,
    description: t.description,
    keywords: t.keywords,
    url: `/tools/${t.slug}`,
  }));
  const newsItems = (await getCollection('news'))
    .filter((a: CollectionEntry<'news'>) => !a.data.draft)
    .map((a: CollectionEntry<'news'>) => ({
      type: 'news' as const,
      slug: a.id,
      name: a.data.title,
      category: 'news',
      categoryName: `News · ${a.data.category}`,
      description: a.data.description,
      keywords: a.data.tags,
      url: `/news/${a.id}`,
    }));
  const appItems = apps.map((a) => ({
    type: 'app' as const,
    slug: a.slug,
    name: a.name,
    category: 'apps',
    categoryName: `Free Apps · ${a.category}`,
    description: a.tagline,
    keywords: a.keywords,
    url: `/apps/${a.slug}`,
  }));
  return new Response(JSON.stringify([...toolItems, ...newsItems, ...appItems]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
