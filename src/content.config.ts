import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('ToolNest Team'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Slugs of tools in src/data/tools.ts that this guide relates to. */
    relatedTools: z.array(z.string()).default([]),
    /** FAQs rendered as a section + FAQPage schema on the article page. */
    faqs: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    /** Optional featured image path (local, self-hosted originals only). */
    featuredImage: z.string().optional(),
  }),
});
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Health Tips', 'Nutrition', 'Weight Gain', 'Weight Loss', 'Lifestyle']),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Cover image path (local, self-hosted originals only). */
    cover: z.string(),
    author: z.string().default('ToolNest Team'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Show the standard health-information disclaimer at the end of the article. */
    disclaimer: z.boolean().default(true),
  }),
});
export const collections = { guides, news };
