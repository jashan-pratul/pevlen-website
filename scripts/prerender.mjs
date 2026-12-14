/**
 * Static Multi-Page Pre-renderer for GitHub Pages & Static Hosts.
 *
 * Emits both `<route>/index.html` and `<route>.html` for every non-root route
 * so clean URLs work without redirects or SPA fallback mismatches across
 * GitHub Pages, Vite MPA preview, Cloudflare Pages, Netlify, and Vercel.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.ssr-temp');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLd(pathname, COMPANY, PRODUCTS) {
  const verifiedOrigin = COMPANY.verifiedCanonicalBase
    ? COMPANY.verifiedCanonicalBase.replace(/\/+$/, '')
    : null;

  if (pathname === '/') {
    const org = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: COMPANY.name,
      description: COMPANY.positioning,
    };
    if (verifiedOrigin) {
      org.url = `${verifiedOrigin}/`;
    }
    if (COMPANY.contact.email) {
      org.email = COMPANY.contact.email;
    }
    return org;
  }
  if (pathname === '/products/kestlo') {
    const publisher = { '@type': 'Organization', name: COMPANY.name };
    if (verifiedOrigin) {
      publisher.url = `${verifiedOrigin}/`;
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: PRODUCTS.kestlo.name,
      operatingSystem: 'Android',
      applicationCategory: 'UtilitiesApplication',
      description: PRODUCTS.kestlo.summary,
      publisher,
    };
  }
  if (pathname === '/products/repropack') {
    const publisher = { '@type': 'Organization', name: COMPANY.name };
    if (verifiedOrigin) {
      publisher.url = `${verifiedOrigin}/`;
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: PRODUCTS.repropack.name,
      operatingSystem: 'Chrome, Chromium',
      applicationCategory: 'DeveloperApplication',
      description: PRODUCTS.repropack.summary,
      publisher,
    };
  }
  return null;
}

function buildSeoHead({ title, description, canonical, ogType, ogImageHref, jsonLd }) {
  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ];

  if (canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonical)}" />`);
  }

  lines.push(
    `<meta property="og:site_name" content="PEVLEN" />`,
    `<meta property="og:type" content="${escapeHtml(ogType || 'website')}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );

  if (canonical) {
    lines.push(`<meta property="og:url" content="${escapeHtml(canonical)}" />`);
  }

  lines.push(
    `<meta property="og:image" content="${escapeHtml(ogImageHref)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageHref)}" />`,
  );

  if (jsonLd) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);
  }

  return lines.join('\n    ');
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const ssr = await import(ssrEntryUrl);
  const { ROUTES, COMPANY, PRODUCTS, getCanonicalUrl, renderRoute } = ssr;

  const basePath = process.env.VITE_BASE_PATH || '/';
  const normalizedBase = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const faviconHref = `${normalizedBase}/favicon.svg`;
  const verifiedOrigin = COMPANY.verifiedCanonicalBase
    ? COMPANY.verifiedCanonicalBase.replace(/\/+$/, '')
    : null;
  const ogImageHref = verifiedOrigin ? `${verifiedOrigin}/og-card.svg` : `${normalizedBase}/og-card.svg`;

  for (const route of ROUTES) {
    const appHtml = renderRoute(route.path);
    const canonical = getCanonicalUrl(route.path);
    const jsonLd = buildJsonLd(route.path, COMPANY, PRODUCTS);
    const seoHead = buildSeoHead({
      title: route.title,
      description: route.description,
      canonical,
      ogType: route.ogType,
      ogImageHref,
      jsonLd,
    });

    const pageHtml = template
      .replace(/<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/, seoHead)
      .replace(/href="[^"]*favicon\.svg"/, `href="${faviconHref}"`)
      .replace('<!--APP_HTML-->', appHtml);

    if (route.path === '/') {
      const outPath = path.join(distDir, 'index.html');
      fs.writeFileSync(outPath, pageHtml, 'utf-8');
      console.log(`[prerender] / -> ${path.relative(rootDir, outPath)}`);
    } else {
      const relClean = route.path.slice(1);
      const dirIndexOut = path.join(distDir, relClean, 'index.html');
      const flatHtmlOut = path.join(distDir, `${relClean}.html`);

      fs.mkdirSync(path.dirname(dirIndexOut), { recursive: true });
      fs.mkdirSync(path.dirname(flatHtmlOut), { recursive: true });
      fs.writeFileSync(dirIndexOut, pageHtml, 'utf-8');
      fs.writeFileSync(flatHtmlOut, pageHtml, 'utf-8');
      console.log(
        `[prerender] ${route.path} -> ${path.relative(rootDir, dirIndexOut)} & ${path.relative(rootDir, flatHtmlOut)}`,
      );
    }
  }

  // Generate static 404.html for GitHub Pages
  const notFoundAppHtml = renderRoute('/404');
  const notFoundSeo = buildSeoHead({
    title: 'Page Not Found — PEVLEN',
    description: 'The requested page could not be found on the PEVLEN website.',
    canonical: null,
    ogType: 'website',
    ogImageHref,
    jsonLd: null,
  });
  const notFoundHtml = template
    .replace(/<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/, notFoundSeo)
    .replace(/href="[^"]*favicon\.svg"/, `href="${faviconHref}"`)
    .replace('<!--APP_HTML-->', notFoundAppHtml);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('[prerender] /404 -> dist/404.html');

  // Generate sitemap.xml (uses verifiedCanonicalBase when set, falling back to intended domain template)
  const sitemapBase = verifiedOrigin || COMPANY.siteUrl.replace(/\/+$/, '');
  const sitemapUrls = ROUTES.map((route) => {
    const loc = route.path === '/' ? `${sitemapBase}/` : `${sitemapBase}${route.path}`;
    return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n  </url>`;
  }).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('[prerender] sitemap.xml -> dist/sitemap.xml');

  // Remove temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
