import { describe, expect, it } from 'vitest';
import { COMPANY, PRODUCTS } from '../src/config/company';
import {
  ROUTES,
  getCanonicalUrl,
  getRouteMeta,
  normalizePathname,
  resolveHref,
} from '../src/config/routes';
import { renderRoute } from '../src/entry-server';

describe('Route Resolution & Canonical Metadata', () => {
  it('normalizes trailing slashes, query parameters, hashes, and subpath bases', () => {
    expect(normalizePathname('/')).toBe('/');
    expect(normalizePathname('/products/')).toBe('/products');
    expect(normalizePathname('/products/kestlo/?ref=nav#top')).toBe('/products/kestlo');
    expect(normalizePathname('/pevlen-repo/about/', '/pevlen-repo/')).toBe('/about');
    expect(normalizePathname('/pevlen-repo', '/pevlen-repo/')).toBe('/');
  });

  it('resolves base-aware hrefs cleanly for root and GitHub Pages project subpaths', () => {
    expect(resolveHref('/products', '/')).toBe('/products');
    expect(resolveHref('/products', '/pevlen/')).toBe('/pevlen/products');
    expect(resolveHref('#technology', '/pevlen/')).toBe('#technology');
    expect(resolveHref('https://example.org/docs', '/pevlen/')).toBe('https://example.org/docs');
  });

  it('defines unique titles, descriptions, and conditional canonical URLs for every published route', () => {
    expect(getRouteMeta('/')?.title).toBe('PEVLEN — Independent Software Company');

    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const route of ROUTES) {
      expect(route.title.length).toBeGreaterThan(10);
      expect(route.description.length).toBeGreaterThan(40);
      titles.add(route.title);
      descriptions.add(route.description);

      const meta = getRouteMeta(route.path);
      expect(meta?.path).toBe(route.path);

      // Canonical URLs remain null until verifiedCanonicalBase is explicitly configured
      expect(getCanonicalUrl(route.path, null)).toBeNull();
      expect(getCanonicalUrl(route.path, 'https://pevlen.com')).toMatch(
        /^https:\/\/pevlen\.com\//,
      );
    }

    expect(titles.size).toBe(ROUTES.length);
    expect(descriptions.size).toBe(ROUTES.length);
  });
});

describe('SSR Pre-render, Asset Integration & Founder Anonymity Verification', () => {
  it('renders every canonical route and 404 fallback with a single primary <h1> and main landmark', () => {
    for (const route of ROUTES) {
      const html = renderRoute(route.path);
      expect(html).toContain('<main id="main-content"');
      const h1Matches = html.match(/<h1[\s>]/g) ?? [];
      expect(h1Matches.length).toBe(1);
    }

    const notFoundHtml = renderRoute('/non-existent-route');
    expect(notFoundHtml).toContain('This page does not exist.');
  });

  it('integrates all supplied PEVLEN brand assets and authentic Kestlo/ReproPack product visuals', () => {
    const homeHtml = renderRoute('/');
    expect(homeHtml).toContain('Independent software.');
    expect(homeHtml).toContain('Built for permanence.');
    expect(homeHtml).toContain('Built around what matters.');
    expect(homeHtml).toContain('PEVLEN%20Over%20Earth%E2%80%99s%20Glowing%20Horizon.png');
    expect(homeHtml).toContain('Glossy%20Silver%20Abstract%20P%20Logo.png');
    expect(homeHtml).toContain('/products/kestlo-tools-dark.png');
    expect(homeHtml).toContain('/products/repropack-logo.png');

    const aboutHtml = renderRoute('/about');
    expect(aboutHtml).toContain('Glossy%20PEVLEN%20Silver%20Emblem.png');
    expect(aboutHtml).not.toContain('PEVLEN%20Logo%20on%20Minimalist%20Gradient.png');
  });

  it('renders zero theme toggle controls across every route', () => {
    for (const route of [...ROUTES.map((r) => r.path), '/404']) {
      const html = renderRoute(route);
      expect(html).not.toContain('Switch color theme');
      expect(html).not.toContain('theme-icon');
    }
  });

  it('enforces founder anonymity while exposing official support contact and Kestlo legal routes', () => {
    expect(COMPANY.contact.email).toBe('pevlen.support@gmail.com');
    expect(COMPANY.contact.postalAddress).toBeNull();
    expect(COMPANY.contact.telephone).toBeNull();

    const configDump = JSON.stringify({ COMPANY, PRODUCTS }).toLowerCase();
    expect(configDump).not.toContain('jashan');
    expect(configDump).not.toContain('pratul');
    expect(configDump).not.toContain('jashanpratul@gmail.com');

    for (const route of [...ROUTES.map((r) => r.path), '/404']) {
      const htmlLower = renderRoute(route).toLowerCase();
      expect(htmlLower).not.toContain('jashan');
      expect(htmlLower).not.toContain('pratul');
      expect(htmlLower).not.toContain('jashanpratul@gmail.com');
      expect(htmlLower).not.toContain('repropack.vercel.app');
    }

    const contactHtml = renderRoute('/contact');
    expect(contactHtml).toContain('mailto:pevlen.support@gmail.com');
    expect(contactHtml).toContain('Email Support');
    expect(contactHtml).toContain('Kestlo Android support');
    expect(contactHtml).not.toContain('Compose an inquiry');

    const kestloTermsHtml = renderRoute('/terms/kestlo');
    expect(kestloTermsHtml).toContain('Kestlo Terms of Service');
    expect(kestloTermsHtml).toContain('com.pevlen.kestlo');
    expect(kestloTermsHtml).toContain('mailto:pevlen.support@gmail.com');
    expect(kestloTermsHtml).toContain('href="/privacy/kestlo"');
    expect(kestloTermsHtml).toContain('https://www.pevlen.com/privacy/kestlo');
  });

  it('maintains source-verified technical disclosures on Kestlo 1.0.1 Privacy Policy and ReproPack pages', () => {
    const kestloPrivacyHtml = renderRoute('/privacy/kestlo');
    expect(kestloPrivacyHtml).toContain('December 28, 2026');
    expect(kestloPrivacyHtml).toContain('Kestlo 1.0.1 (com.pevlen.kestlo)');
    expect(kestloPrivacyHtml).toContain('android.permission.INTERNET');
    expect(kestloPrivacyHtml).toContain('allowBackup=&quot;false&quot;');
    expect(kestloPrivacyHtml).toContain('data_extraction_rules.xml');
    expect(kestloPrivacyHtml).toContain('Obsidian Dark');
    expect(kestloPrivacyHtml).toContain('stores no theme-selection preference');
    expect(kestloPrivacyHtml).not.toContain('SYSTEM');
    expect(kestloPrivacyHtml).toContain('default_export_prefix');
    expect(kestloPrivacyHtml).toContain('filesDir/kestlo_saved_exports');
    expect(kestloPrivacyHtml).toContain('do not expire automatically after 2 hours');
    expect(kestloPrivacyHtml).toContain('Settings → Local workspace');
    expect(kestloPrivacyHtml).toContain('Delete internal copies');
    expect(kestloPrivacyHtml).toContain('cacheDir/kestlo_inputs/');
    expect(kestloPrivacyHtml).toContain('cacheDir/kestlo_work/');
    expect(kestloPrivacyHtml).toContain('cacheDir/kestlo_exports/');
    expect(kestloPrivacyHtml).toContain('custom_presets.json');
    expect(kestloPrivacyHtml).toContain('recent_exports.json');
    expect(kestloPrivacyHtml).toContain('pdfbox-android');
    expect(kestloPrivacyHtml).toContain('mailto:pevlen.support@gmail.com');
    expect(kestloPrivacyHtml).toContain('https://www.pevlen.com/privacy/kestlo');

    const repropackHtml = renderRoute('/products/repropack');
    expect(repropackHtml).toContain(PRODUCTS.repropack.name);
    expect(repropackHtml).toContain('best-effort');
  });
});
