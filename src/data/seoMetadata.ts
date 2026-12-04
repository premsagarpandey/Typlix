export const SITE_URL = 'https://typlix.web.app';
export const SITE_NAME = 'Typlix';
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/logo.png`;

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'CollectionPage';
  isNotFound?: boolean;
}

const INDEXABLE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, nofollow';

export const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'Typlix Typing — Free Touch Typing Speed Test, 50 Lessons & Code Game',
    description:
      'Typlix (Typlix Typing) is a free, ad-free touch typing tutor, speed test, and developer code game with 50 progressive lessons, 9 coding languages, mechanical switch audio, and offline PWA support.',
    canonical: `${SITE_URL}/`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'WebPage',
  },
  '/game': {
    title: 'Practice Typing, Speed Test & Code Mode — Typlix Typing',
    description:
      'Play Typlix Typing online: 50 guided touch typing lessons, 15s–120s timed WPM speed tests, curated quotes, custom text, and developer code syntax across 9 programming languages.',
    canonical: `${SITE_URL}/game`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'WebPage',
  },
  '/stats': {
    title: 'Typing Speed Analytics & WPM Progress — Typlix Typing',
    description:
      'Track your net WPM, raw WPM, accuracy percentage, typing consistency, and language-wise coding speed history on the Typlix analytics dashboard.',
    canonical: `${SITE_URL}/stats`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'CollectionPage',
  },
  '/about': {
    title: 'About Prem Sagar Pandey — Creator of Typlix Typing',
    description:
      'Meet Prem Sagar Pandey, Full Stack Software Engineer and creator of Typlix Typing — a free, privacy-first touch typing trainer, WPM benchmark, and developer code practice app.',
    canonical: `${SITE_URL}/about`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'AboutPage',
  },
  '/settings': {
    title: 'Typing Preferences, Mechanical Audio & Layouts — Typlix',
    description:
      'Customize keyboard layouts (QWERTY, Dvorak, Colemak, AZERTY), mechanical switch sound profiles, haptics, themes, and local storage settings on Typlix.',
    canonical: `${SITE_URL}/settings`,
    robots: NOINDEX_ROBOTS,
    schemaType: 'WebPage',
  },
  '/profile': {
    title: 'Profile & Cloud Progress Sync — Typlix',
    description:
      'Manage your Typlix profile, view synced typing milestones, generate report cards, and control your cloud account settings.',
    canonical: `${SITE_URL}/profile`,
    robots: NOINDEX_ROBOTS,
    schemaType: 'WebPage',
  },
  '/privacy': {
    title: 'Privacy Policy & Data Minimization — Typlix Typing',
    description:
      'Read the Typlix Privacy Policy compliant with India DPDP Act 2023 and GDPR, featuring strict data minimization, zero tracking ads, and full data erasure.',
    canonical: `${SITE_URL}/privacy`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'WebPage',
  },
  '/terms': {
    title: 'Terms & Conditions — Typlix Typing',
    description:
      'Review the Terms & Conditions, acceptable usage guidelines, ergonomic health disclosures, and intellectual property policies for Typlix Typing.',
    canonical: `${SITE_URL}/terms`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'WebPage',
  },
  '/cookies': {
    title: 'Cookie & Storage Policy — Typlix Typing',
    description:
      'Inspect how Typlix handles browser storage and preferences with zero third-party advertising cookies and full Global Privacy Control (GPC) support.',
    canonical: `${SITE_URL}/cookies`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'WebPage',
  },
  '/refund': {
    title: '100% Free Platform & No-Charge Policy — Typlix Typing',
    description:
      'Typlix is 100% free forever with no paywalls, subscriptions, or payment processing. Learn more in our No-Charge & Cancellation Policy.',
    canonical: `${SITE_URL}/refund`,
    robots: INDEXABLE_ROBOTS,
    schemaType: 'WebPage',
  },
};

export const PRERENDER_ROUTES: readonly string[] = [
  '/',
  '/game',
  '/stats',
  '/about',
  '/privacy',
  '/terms',
  '/cookies',
  '/refund',
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteSeo(pathname: string): RouteSeoMeta {
  const normalized = normalizePathname(pathname);
  const matched = ROUTE_SEO_MAP[normalized];
  if (matched) return matched;

  return {
    title: 'Page Not Found (404) — Typlix Typing',
    description: 'The requested page could not be found on Typlix Typing.',
    canonical: `${SITE_URL}/`,
    robots: NOINDEX_ROBOTS,
    schemaType: 'WebPage',
    isNotFound: true,
  };
}
