/**
 * ToolNest Free Apps — registry of genuinely free and open source Android
 * apps. HARD RULES for anyone editing this file:
 *  - Only apps that are free and open source (FOSS) may be listed.
 *  - Download links may ONLY point to Google Play, F-Droid, or the
 *    developer's official website. Never link to APK-mirror, mod or
 *    "premium unlocked" sites, and never host APK files.
 *  - The unit tests in tests/apps.test.ts enforce the link rules.
 */
export interface AppLinks {
  /** Google Play listing URL (play.google.com/store/apps/details?id=…). */
  playStore?: string;
  /** F-Droid package page URL (f-droid.org/packages/<package id>/). */
  fdroid?: string;
  /** The developer's official website. */
  officialSite?: string;
}

export interface FreeApp {
  slug: string;
  name: string;
  tagline: string;
  /** Two short paragraphs of original description copy. */
  description: [string, string];
  category: string;
  /** Badge label — every app in this directory is open source. */
  licenseLabel: string;
  /** Specific licence name, e.g. "GPL-3.0". */
  licenseName: string;
  features: string[];
  links: AppLinks;
  /** Optional honest note shown next to the download buttons. */
  installNote?: string;
  keywords: string[];
  /** Shown in the homepage "Featured Free Apps" strip (max 4). */
  featured?: boolean;
}

export const apps: FreeApp[] = [
  {
    slug: 'f-droid',
    name: 'F-Droid',
    tagline: 'The free and open source app store for Android',
    description: [
      'F-Droid is a community-run app store that only carries free and open source Android apps. Every app in its catalogue is built from publicly available source code, and the store flags apps that contain advertising, tracking or other anti-features, so you know exactly what you are installing.',
      'It is the friendliest way into the open source Android world: install F-Droid once, and you can browse, install and update hundreds of quality apps — including most of the apps listed on this page — without a Google account and without paying anything.',
    ],
    category: 'App Stores',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'Only free and open source apps — no paid apps or in-app purchases',
      'Apps are built from source and labelled if they track you or show ads',
      'Automatic updates for everything you install through it',
      'No account or sign-up needed',
    ],
    links: {
      fdroid: 'https://f-droid.org/packages/org.fdroid.fdroid/',
      officialSite: 'https://f-droid.org',
    },
    installNote:
      'F-Droid is itself an app store, so it is not on Google Play. Download it from the official F-Droid website and allow your browser to install it when Android asks.',
    keywords: ['app store', 'open source', 'foss', 'repository', 'fdroid'],
    featured: true,
  },
  {
    slug: 'vlc',
    name: 'VLC',
    tagline: 'The media player that plays almost anything',
    description: [
      'VLC is the world\u2019s most popular open source media player, famous for playing virtually any video or audio file you throw at it — MKV, MP4, AVI, FLAC and hundreds more — with no extra codecs to hunt down and no advertising.',
      'On Android it handles local files, network streams and disc images, with extras like subtitle downloads, an audio equaliser and Chromecast support. It is developed by the non-profit VideoLAN project and is completely free: there is no premium version hiding features behind a paywall.',
    ],
    category: 'Media',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-2.0 / LGPL-2.1',
    features: [
      'Plays almost every video and audio format with no extra codecs',
      'No ads, no tracking and no in-app purchases',
      'Subtitle support, equaliser and playback speed control',
      'Streams from local networks, DLNA servers and web links',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=org.videolan.vlc',
      fdroid: 'https://f-droid.org/packages/org.videolan.vlc/',
      officialSite: 'https://www.videolan.org',
    },
    keywords: ['video player', 'media player', 'music', 'movies', 'mkv', 'streaming'],
    featured: true,
  },
  {
    slug: 'firefox',
    name: 'Firefox',
    tagline: 'A fast, private browser from a non-profit',
    description: [
      'Firefox is Mozilla\u2019s flagship web browser, built by a non-profit that does not make its money from advertising or from selling your data. Its Enhanced Tracking Protection blocks many trackers and fingerprinting scripts automatically, on every site.',
      'You get a fast, modern browser with tab collections, a private browsing mode one tap away, and a wide range of add-ons — including proper ad blockers. Firefox Sync can carry your bookmarks, tabs and passwords between your phone and computer, protected by encryption.',
    ],
    category: 'Browsers & Privacy',
    licenseLabel: 'Open Source',
    licenseName: 'MPL-2.0',
    features: [
      'Automatic tracking protection and one-tap private browsing',
      'Real add-on support, including ad blockers',
      'Syncs bookmarks, tabs and passwords across devices',
      'Made by the non-profit Mozilla, not an advertising company',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=org.mozilla.firefox',
      fdroid: 'https://f-droid.org/packages/org.mozilla.fennec_fdroid/',
      officialSite: 'https://www.mozilla.org/firefox/',
    },
    installNote:
      'On F-Droid, Firefox is listed as \u201CFennec F-Droid\u201D — Mozilla\u2019s own Firefox build prepared for the F-Droid store, with proprietary bits removed.',
    keywords: ['browser', 'web', 'privacy', 'mozilla', 'fennec'],
    featured: true,
  },
  {
    slug: 'signal',
    name: 'Signal',
    tagline: 'Private messaging with end-to-end encryption',
    description: [
      'Signal is a messaging app built around privacy: every message, call and video chat is end-to-end encrypted by default, and the non-profit Signal Foundation cannot read your conversations or see who you talk to.',
      'It covers the everyday essentials well — group chats, voice and video calls, disappearing messages, and sending photos, videos and files. There are no ads and no trackers, and your phone number is all you need to sign up.',
    ],
    category: 'Communication',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'End-to-end encryption for messages, calls and groups by default',
      'No ads and no trackers, run by a non-profit foundation',
      'Disappearing messages and screen-security options',
      'Free voice and video calls anywhere in the world',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=org.thoughtcrime.securesms',
      officialSite: 'https://signal.org',
    },
    installNote:
      'Signal is not distributed through F-Droid. Get it from Google Play or from Signal\u2019s official website — never from an APK download site.',
    keywords: ['messenger', 'chat', 'encrypted', 'private', 'calls', 'messaging'],
    featured: true,
  },
  {
    slug: 'thunderbird-mail',
    name: 'Thunderbird Mail (K-9)',
    tagline: 'A privacy-friendly email app for every provider',
    description: [
      'Thunderbird Mail is the Android home of Mozilla\u2019s well-known Thunderbird email project, built on the long-running open source K-9 Mail app. It works with almost any email provider — Gmail, Outlook, Yahoo or your own mail server — using the standard IMAP and POP3 protocols.',
      'You can manage several accounts in one unified inbox, search mail on the device and on the server, and encrypt messages with OpenPGP using the OpenKeychain app. There is no tracking built in: the app only ever talks to your own email provider.',
    ],
    category: 'Communication',
    licenseLabel: 'Open Source',
    licenseName: 'Apache-2.0',
    features: [
      'Multiple accounts with a unified inbox',
      'Works with almost any email provider over IMAP and POP3',
      'Optional OpenPGP encryption with OpenKeychain',
      'No tracking — connects only to your mail provider',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.fsck.k9',
      fdroid: 'https://f-droid.org/packages/com.fsck.k9/',
      officialSite: 'https://k9mail.app',
    },
    installNote:
      'The app began life as K-9 Mail and still uses the K-9 name and package in the stores while it becomes Thunderbird Mail — both names refer to the same official app.',
    keywords: ['email', 'mail', 'k-9', 'k9', 'imap', 'inbox'],
  },
  {
    slug: 'keepassdx',
    name: 'KeePassDX',
    tagline: 'Keep every password in one encrypted vault',
    description: [
      'KeePassDX is a password manager that stores all of your passwords, cards and notes in a single encrypted database file that you control. The file format works with the wider KeePass family of apps on Windows, Mac, Linux and iPhone, so your vault is never locked to one phone.',
      'Because the database lives on your device — or in cloud storage that you choose — there is no company server holding your passwords. Unlock it with a master password or your fingerprint, and let the built-in autofill sign you in to apps and websites.',
    ],
    category: 'Browsers & Privacy',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'One encrypted vault for passwords, cards and secure notes',
      'Compatible with KeePass databases from desktop apps',
      'Fingerprint unlock and Android autofill support',
      'No account and no server — your file stays yours',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.kunzisoft.keepass.libre',
      fdroid: 'https://f-droid.org/packages/com.kunzisoft.keepass.libre/',
      officialSite: 'https://www.keepassdx.com',
    },
    keywords: ['password manager', 'passwords', 'vault', 'keepass', 'security'],
  },
  {
    slug: 'antennapod',
    name: 'AntennaPod',
    tagline: 'A podcast player with no ads and no accounts',
    description: [
      'AntennaPod is a podcast player and manager made by volunteers, with no advertising and no account to create. Search millions of podcasts, subscribe in one tap, and download episodes to listen offline wherever you are.',
      'It gives you the controls serious listeners want — variable playback speed, a sleep timer, automatic downloads and clean-up, and chapter support — while staying simple enough for a first podcast app. If you want it, subscriptions can sync between devices through the free gpodder.net service.',
    ],
    category: 'Media',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'Search and subscribe to millions of free podcasts',
      'Downloads for offline listening with automatic clean-up',
      'Playback speed control, sleep timer and chapter support',
      'No ads, no account, optional device sync',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=de.danoeh.antennapod',
      fdroid: 'https://f-droid.org/packages/de.danoeh.antennapod/',
      officialSite: 'https://antennapod.org',
    },
    keywords: ['podcast', 'podcasts', 'audio', 'episodes', 'rss'],
  },
  {
    slug: 'aegis-authenticator',
    name: 'Aegis Authenticator',
    tagline: 'Two-factor codes in an encrypted vault',
    description: [
      'Aegis Authenticator generates the six-digit two-factor authentication (2FA) codes that protect your online accounts, and stores the secrets behind them in an encrypted vault protected by your password or fingerprint.',
      'Unlike many authenticator apps, Aegis makes backups easy: export an encrypted backup file and keep it somewhere safe, so a lost phone does not lock you out of your accounts. It supports both time-based (TOTP) and counter-based (HOTP) codes and works fully offline.',
    ],
    category: 'Utilities',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'Encrypted vault for all your 2FA secrets',
      'Encrypted backups you can export and restore',
      'Fingerprint unlock, with groups and icons to stay organised',
      'Supports TOTP and HOTP codes and works fully offline',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis',
      fdroid: 'https://f-droid.org/packages/com.beemdevelopment.aegis/',
      officialSite: 'https://getaegis.app',
    },
    keywords: ['2fa', 'authenticator', 'totp', 'two-factor', 'otp', 'security'],
  },
  {
    slug: 'osmand',
    name: 'OsmAnd',
    tagline: 'Offline maps and navigation from OpenStreetMap',
    description: [
      'OsmAnd turns your phone into an offline sat-nav using OpenStreetMap data. Download the maps for a country or region once, and you can navigate without any mobile signal — ideal for road trips, hiking and travelling abroad without roaming charges.',
      'It plans routes for cars, cycling and walking, records GPX tracks, and shows contour lines and hill shading for the outdoors. Because the maps come from the community-run OpenStreetMap project, they often include paths and local details that commercial maps miss.',
    ],
    category: 'Utilities',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'Full offline maps and turn-by-turn navigation',
      'Routes for driving, cycling, walking and more',
      'GPX track recording and trip-planning tools',
      'Based on free OpenStreetMap data, updated regularly',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=net.osmand',
      fdroid: 'https://f-droid.org/packages/net.osmand.plus/',
      officialSite: 'https://osmand.net',
    },
    installNote:
      'On F-Droid the app is listed as \u201COsmAnd~\u201D — the full open source build, which includes unlimited map downloads for free.',
    keywords: ['maps', 'navigation', 'offline', 'gps', 'openstreetmap', 'travel'],
  },
  {
    slug: 'kde-connect',
    name: 'KDE Connect',
    tagline: 'Connect your phone and computer as one',
    description: [
      'KDE Connect links your Android phone with your computer over your local Wi-Fi so the two work together. Phone notifications appear on your desktop, and you can reply to messages without picking up the phone.',
      'You can also share files in both directions, copy text on one device and paste it on the other, use your phone as a presentation remote or touchpad, and check your phone\u2019s battery level from your desk. It works with Windows, Mac and Linux — not just KDE desktops.',
    ],
    category: 'Productivity',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-2.0 / GPL-3.0',
    features: [
      'Phone notifications and message replies on your computer',
      'Fast local file sharing between phone and PC',
      'Shared clipboard — copy on one device, paste on the other',
      'Remote control: touchpad, media keys and presentation clicker',
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=org.kde.kdeconnect_tp',
      fdroid: 'https://f-droid.org/packages/org.kde.kdeconnect_tp/',
      officialSite: 'https://kdeconnect.kde.org',
    },
    keywords: ['phone link', 'sync', 'notifications', 'file sharing', 'desktop', 'kde'],
  },
  {
    slug: 'syncthing',
    name: 'Syncthing',
    tagline: 'Sync files between your devices — no cloud',
    description: [
      'Syncthing keeps folders in sync between your phone, computer and other devices directly, with no cloud company in the middle. Photos can flow to your laptop and documents stay identical everywhere, encrypted while they travel.',
      'You choose exactly which folders to share with which devices, and nothing is stored on a central server. On Android, the actively maintained Syncthing-Fork app wraps the same trusted Syncthing engine in a phone-friendly interface, with per-folder sync conditions to save battery.',
    ],
    category: 'Utilities',
    licenseLabel: 'Open Source',
    licenseName: 'MPL-2.0',
    features: [
      'Direct device-to-device sync — no cloud storage needed',
      'Encrypted transfers that stay under your control',
      'Choose folders and devices; nothing is shared by default',
      'Works across Android, Windows, Mac and Linux',
    ],
    links: {
      fdroid: 'https://f-droid.org/packages/com.github.catfriend1.syncthingandroid/',
      officialSite: 'https://syncthing.net',
    },
    installNote:
      'The original Syncthing Android app was discontinued in December 2024. The F-Droid link points to Syncthing-Fork, the maintained community successor that F-Droid itself recommends.',
    keywords: ['file sync', 'backup', 'cloud alternative', 'folders', 'p2p'],
  },
  {
    slug: 'termux',
    name: 'Termux',
    tagline: 'A real Linux terminal in your pocket',
    description: [
      'Termux is a terminal emulator and Linux environment that turns an Android phone into a pocket development machine. It includes the bash and zsh shells and a package manager with thousands of familiar Linux tools.',
      'You can edit code in vim or nano, run Python, compile with gcc and clang, manage projects with git, and SSH into servers — all on the phone, with no root access needed. It is a favourite of developers, students and system administrators who want a real command line anywhere.',
    ],
    category: 'Productivity',
    licenseLabel: 'Open Source',
    licenseName: 'GPL-3.0',
    features: [
      'Full bash and zsh terminal with a Debian-style package manager',
      'Python, git, SSH, gcc/clang and thousands of packages',
      'Edit and run code entirely on your phone',
      'No root access required',
    ],
    links: {
      fdroid: 'https://f-droid.org/packages/com.termux/',
      officialSite: 'https://termux.dev',
    },
    installNote:
      'Install Termux from F-Droid. The Termux team recommends the F-Droid build, which is the version they keep up to date.',
    keywords: ['terminal', 'linux', 'shell', 'bash', 'developer', 'ssh', 'coding'],
  },
];

export function getApp(slug: string): FreeApp | undefined {
  return apps.find((a) => a.slug === slug);
}

export const featuredApps: FreeApp[] = apps.filter((a) => a.featured);
