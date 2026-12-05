import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = join(rootDir, 'dist');
const serverDir = join(rootDir, 'dist-server');
const templatePath = join(distDir, 'index.html');
const serverEntryPath = join(serverDir, 'entry-server.js');

if (!existsSync(templatePath)) {
  throw new Error('dist/index.html not found after client build');
}
if (!existsSync(serverEntryPath)) {
  throw new Error('dist-server/entry-server.js not found after SSR build');
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const template = readFileSync(templatePath, 'utf8');
const { render, siteMeta } = await import(pathToFileURL(serverEntryPath).href);

const orgJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteMeta.operatorName,
  alternateName: siteMeta.appName,
  url: siteMeta.siteUrl,
  logo: `${siteMeta.siteUrl}/favicon.svg`,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: siteMeta.supportEmail,
    },
    {
      '@type': 'ContactPoint',
      contactType: 'privacy',
      email: siteMeta.privacyEmail,
    },
  ],
});

const routes = ['/', '/privacy', '/terms', '/contact', '/security', '/data-deletion'];

for (const route of routes) {
  const { html, title, description } = render(route);
  const canonicalUrl = route === '/' ? `${siteMeta.siteUrl}/` : `${siteMeta.siteUrl}${route}`;

  let pageHtml = template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    )
    .replace(
      '</head>',
      `  <script type="application/ld+json">${orgJsonLd}</script>\n  </head>`
    )
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  if (route === '/') {
    writeFileSync(join(distDir, 'index.html'), pageHtml, 'utf8');
  } else {
    const outDir = join(distDir, route.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), pageHtml, 'utf8');
  }
}

copyFileSync(join(distDir, 'index.html'), join(distDir, '404.html'));
rmSync(serverDir, { recursive: true, force: true });

console.log(`Prerendered static HTML for ${routes.join(', ')}, and 404.html`);
