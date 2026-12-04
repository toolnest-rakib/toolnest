/**
 * ToolNest Free Apps — shared constants and pure helpers for the free and
 * open source apps directory. Kept free of Astro imports so the logic can
 * be unit-tested with the Node test runner (see tests/apps.test.ts).
 *
 * Safety model: ToolNest never hosts APK files and never links to APK
 * mirrors or mod sites. A link is allowed only when it points to Google
 * Play, F-Droid, or the official website of one of the listed apps.
 */
import { apps, type FreeApp } from '../data/apps.ts';

export const APP_CATEGORIES = [
  'App Stores',
  'Media',
  'Browsers & Privacy',
  'Communication',
  'Productivity',
  'Utilities',
] as const;

export type AppCategory = (typeof APP_CATEGORIES)[number];

/** Shown on the listing and on every app detail page. */
export const APP_SAFETY_MESSAGE =
  'Only download apps from official sources — modded APKs can contain malware and steal your data.';

/** Hosts of the two official stores this directory is allowed to link to. */
export const OFFICIAL_STORE_HOSTS = ['play.google.com', 'f-droid.org'] as const;

export interface OfficialLink {
  kind: 'play' | 'fdroid' | 'site';
  label: string;
  url: string;
}

/** The app's official links, in display order: Play, F-Droid, website. */
export function getOfficialLinks(app: FreeApp): OfficialLink[] {
  const out: OfficialLink[] = [];
  if (app.links.playStore) out.push({ kind: 'play', label: 'Get it on Google Play', url: app.links.playStore });
  if (app.links.fdroid) out.push({ kind: 'fdroid', label: 'Get it on F-Droid', url: app.links.fdroid });
  if (app.links.officialSite) out.push({ kind: 'site', label: 'Official website', url: app.links.officialSite });
  return out;
}

/** Every host this directory may link to: the two stores + listed apps' official sites. */
export function allowedAppHosts(list: FreeApp[] = apps): string[] {
  const hosts = new Set<string>(OFFICIAL_STORE_HOSTS);
  for (const app of list) {
    if (app.links.officialSite) hosts.add(new URL(app.links.officialSite).hostname);
  }
  return [...hosts];
}

/**
 * True when a URL is a permitted official link for this directory:
 * HTTPS only, never a direct .apk file, and the host is Google Play,
 * F-Droid, or the official website of a listed app.
 */
export function isAllowedAppLink(url: string, list: FreeApp[] = apps): boolean {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (/\.apk$/i.test(parsed.pathname)) return false;
  return allowedAppHosts(list).includes(parsed.hostname);
}

/** Related apps for a detail page: same category first, then the rest. */
export function getRelatedApps(app: FreeApp, list: FreeApp[] = apps, count = 3): FreeApp[] {
  const others = list.filter((a) => a.slug !== app.slug);
  const sameCategory = others.filter((a) => a.category === app.category);
  const rest = others.filter((a) => a.category !== app.category);
  return [...sameCategory, ...rest].slice(0, count);
}

/** SoftwareApplication JSON-LD for an app detail page (free: price 0). */
export function buildAppJsonLd(app: FreeApp, baseUrl: string) {
  const links = getOfficialLinks(app);
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.description.join(' '),
    url: new URL(`/apps/${app.slug}`, baseUrl).toString(),
    ...(links.length ? { downloadUrl: links[0].url } : {}),
    applicationCategory: app.category,
    operatingSystem: 'Android',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

/** ItemList JSON-LD for the /apps listing page. */
export function buildAppsListJsonLd(list: FreeApp[], baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free and Open Source Android Apps',
    itemListElement: list.map((app, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: app.name,
      url: new URL(`/apps/${app.slug}`, baseUrl).toString(),
    })),
  };
}
