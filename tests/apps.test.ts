import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apps } from '../src/data/apps.ts';
import {
  APP_CATEGORIES,
  APP_SAFETY_MESSAGE,
  allowedAppHosts,
  buildAppJsonLd,
  buildAppsListJsonLd,
  getOfficialLinks,
  getRelatedApps,
  isAllowedAppLink,
} from '../src/lib/apps.ts';

test('apps registry: exactly 12 seed apps with unique slugs', () => {
  assert.equal(apps.length, 12);
  assert.equal(new Set(apps.map((a) => a.slug)).size, 12);
});

test('apps registry: every app uses a known category and is labelled Open Source', () => {
  for (const app of apps) {
    assert.ok((APP_CATEGORIES as readonly string[]).includes(app.category), `${app.slug}: bad category`);
    assert.equal(app.licenseLabel, 'Open Source', `${app.slug}: license label`);
    assert.equal(app.description.length, 2, `${app.slug}: needs two description paragraphs`);
    assert.ok(app.features.length >= 3 && app.features.length <= 4, `${app.slug}: 3-4 features`);
    assert.ok(getOfficialLinks(app).length >= 2, `${app.slug}: needs at least two official links`);
  }
});

test('apps registry: every official link passes the allowed-link check', () => {
  for (const app of apps) {
    for (const link of getOfficialLinks(app)) {
      assert.ok(isAllowedAppLink(link.url), `${app.slug}: disallowed link ${link.url}`);
    }
  }
});

test('apps registry: Play links use real details URLs, F-Droid links use package pages', () => {
  for (const app of apps) {
    if (app.links.playStore) {
      assert.match(app.links.playStore, /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/);
    }
    if (app.links.fdroid) {
      assert.match(app.links.fdroid, /^https:\/\/f-droid\.org\/packages\/[\w.]+\/$/);
    }
  }
});

test('isAllowedAppLink: accepts Play, F-Droid and listed official sites', () => {
  assert.equal(isAllowedAppLink('https://play.google.com/store/apps/details?id=org.videolan.vlc'), true);
  assert.equal(isAllowedAppLink('https://f-droid.org/packages/org.videolan.vlc/'), true);
  assert.equal(isAllowedAppLink('https://signal.org'), true);
});

test('isAllowedAppLink: rejects mirrors, mod sites, http and direct APK files', () => {
  assert.equal(isAllowedAppLink('https://apkpure.com/some-app'), false);
  assert.equal(isAllowedAppLink('https://example.com/vlc-mod-premium-unlocked'), false);
  assert.equal(isAllowedAppLink('http://play.google.com/store/apps/details?id=org.videolan.vlc'), false);
  assert.equal(isAllowedAppLink('https://f-droid.org/packages/org.videolan.vlc/org.videolan.vlc.apk'), false);
  assert.equal(isAllowedAppLink('not a url'), false);
});

test('allowedAppHosts: contains both stores and every official site host', () => {
  const hosts = allowedAppHosts();
  assert.ok(hosts.includes('play.google.com'));
  assert.ok(hosts.includes('f-droid.org'));
  assert.ok(hosts.includes('www.videolan.org'));
  assert.ok(hosts.includes('syncthing.net'));
});

test('getOfficialLinks: Play first, then F-Droid, then website', () => {
  const vlc = apps.find((a) => a.slug === 'vlc')!;
  assert.deepEqual(getOfficialLinks(vlc).map((l) => l.kind), ['play', 'fdroid', 'site']);
  const signal = apps.find((a) => a.slug === 'signal')!;
  assert.deepEqual(getOfficialLinks(signal).map((l) => l.kind), ['play', 'site']);
});

test('getRelatedApps: same category first, excludes the app itself', () => {
  const vlc = apps.find((a) => a.slug === 'vlc')!;
  const related = getRelatedApps(vlc);
  assert.equal(related.length, 3);
  assert.ok(!related.some((a) => a.slug === 'vlc'));
  assert.equal(related[0].slug, 'antennapod'); // the other Media app
});

test('buildAppJsonLd: SoftwareApplication with a free offer', () => {
  const vlc = apps.find((a) => a.slug === 'vlc')!;
  const ld = buildAppJsonLd(vlc, 'https://toolnest.example.com');
  assert.equal(ld['@type'], 'SoftwareApplication');
  assert.equal(ld.offers.price, '0');
  assert.equal(ld.url, 'https://toolnest.example.com/apps/vlc');
  assert.equal(ld.downloadUrl, vlc.links.playStore);
});

test('buildAppsListJsonLd: ItemList positions cover all apps in order', () => {
  const ld = buildAppsListJsonLd(apps, 'https://toolnest.example.com');
  assert.equal(ld['@type'], 'ItemList');
  assert.equal(ld.itemListElement.length, 12);
  assert.equal(ld.itemListElement[0].position, 1);
  assert.equal(ld.itemListElement[11].url, 'https://toolnest.example.com/apps/termux');
});

test('safety message: carries the exact required wording', () => {
  assert.equal(
    APP_SAFETY_MESSAGE,
    'Only download apps from official sources — modded APKs can contain malware and steal your data.',
  );
});
