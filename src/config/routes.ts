import { COMPANY } from './company';

export type RoutePath =
  | '/'
  | '/products'
  | '/products/kestlo'
  | '/products/repropack'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/privacy/kestlo'
  | '/terms'
  | '/terms/kestlo';

export interface RouteMeta {
  readonly path: RoutePath;
  readonly title: string;
  readonly description: string;
  readonly ogType?: 'website' | 'article';
}

export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    title: 'PEVLEN — Independent Software Company',
    description:
      'PEVLEN is an independent software company building useful, thoughtfully designed and reliable digital products, including Kestlo and ReproPack.',
    ogType: 'website',
  },
  {
    path: '/products',
    title: 'Products — PEVLEN',
    description:
      'Explore software products built by PEVLEN, including Kestlo for offline-first Android document preparation and ReproPack for local-first developer diagnostics.',
    ogType: 'website',
  },
  {
    path: '/products/kestlo',
    title: 'Kestlo — Offline-First Document Utility by PEVLEN',
    description:
      'Kestlo is an offline-first Android document utility for target-size PDF compression, photo and signature resizing, PDF merging, page organization, and form presets.',
    ogType: 'website',
  },
  {
    path: '/products/repropack',
    title: 'ReproPack — Developer Diagnostics Utility by PEVLEN',
    description:
      'ReproPack is a local-first Chromium Manifest V3 extension for capturing, inspecting, heuristically redacting, and exporting structured diagnostic events.',
    ogType: 'website',
  },
  {
    path: '/about',
    title: 'Company — PEVLEN',
    description:
      'Learn how PEVLEN operates as an independent software company focused on craftsmanship, simplicity, technical honesty, and long-term product stewardship.',
    ogType: 'website',
  },
  {
    path: '/contact',
    title: 'Contact — PEVLEN',
    description:
      'Contact PEVLEN support at pevlen.support@gmail.com for product questions, technical issues, bug reports, Kestlo support, and general assistance.',
    ogType: 'website',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — PEVLEN',
    description:
      'Privacy policy for the PEVLEN website and overview of product-specific privacy practices across PEVLEN software products.',
    ogType: 'article',
  },
  {
    path: '/privacy/kestlo',
    title: 'Kestlo Privacy Policy — PEVLEN',
    description:
      'Detailed, implementation-verified privacy policy for the Kestlo Android application (com.pevlen.kestlo), covering permissions, SAF file access, local storage, and bundled libraries.',
    ogType: 'article',
  },
  {
    path: '/terms',
    title: 'Terms of Service — PEVLEN',
    description:
      'Terms of Service governing use of the PEVLEN website and software products published by PEVLEN.',
    ogType: 'article',
  },
  {
    path: '/terms/kestlo',
    title: 'Kestlo Terms of Service — PEVLEN',
    description:
      'Terms of Service for the Kestlo Android document utility application (com.pevlen.kestlo), published by PEVLEN.',
    ogType: 'article',
  },
] as const;

export function normalizePathname(rawPath: string, basePath = '/'): string {
  let clean = rawPath.split('?')[0]?.split('#')[0] ?? '/';
  const normalizedBase = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  if (normalizedBase && clean.startsWith(normalizedBase)) {
    clean = clean.slice(normalizedBase.length) || '/';
  }
  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.replace(/\/+$/, '');
  }
  return clean;
}

export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const normalized = normalizePathname(pathname);
  return ROUTES.find((r) => r.path === normalized);
}

export function getCanonicalUrl(
  pathname: string,
  canonicalBase: string | null = COMPANY.verifiedCanonicalBase,
): string | null {
  if (!canonicalBase) {
    return null;
  }
  const cleanBase = canonicalBase.replace(/\/+$/, '');
  const normalized = normalizePathname(pathname);
  return normalized === '/' ? `${cleanBase}/` : `${cleanBase}${normalized}`;
}

export function resolveHref(path: string, basePath = import.meta.env.BASE_URL || '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }
  const normalizedBase = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${cleanPath}` || '/';
}
