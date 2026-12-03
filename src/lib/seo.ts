export const SITE = {
  name: 'ToolNest',
  tagline: 'Simple Tools. Smarter Work.',
  baseUrl: 'https://toolnest.example.com',
  defaultDescription: 'Discover free, fast and easy-to-use online tools designed to make your everyday work simpler.',
  /** Branded 1200×630 social card (public/og-default.png, generated from og-default.svg). */
  defaultOgImage: '/og-default.png',
} as const;
export interface MetaInput { title?: string; description?: string; path?: string; type?: string; image?: string; }
export function buildMeta(input: MetaInput = {}) {
  const title = input.title ? `${input.title} | ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
  const description = input.description ?? SITE.defaultDescription;
  const canonical = new URL(input.path ?? '/', SITE.baseUrl).toString();
  return {
    title, description, canonical,
    og: { title, description, type: input.type ?? 'website', url: canonical, image: new URL(input.image ?? SITE.defaultOgImage, SITE.baseUrl).toString(), siteName: SITE.name },
    twitter: { card: 'summary_large_image' as const, title, description },
  };
}
