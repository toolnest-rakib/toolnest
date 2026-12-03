import type { APIRoute } from 'astro';
import { tools } from '../data/tools';
import { getCategory } from '../data/categories';

export const prerender = true;

export const GET: APIRoute = () => {
  const index = tools.map((t) => ({
    slug: t.slug,
    name: t.name,
    category: t.category,
    categoryName: getCategory(t.category)?.name ?? t.category,
    description: t.description,
    keywords: t.keywords,
    url: `/tools/${t.slug}`,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
