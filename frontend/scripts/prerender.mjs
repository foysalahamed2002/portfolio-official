import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  absoluteUrl,
  createStructuredData,
  PROFILE_IMAGE_ALT,
  PROFILE_IMAGE_HEIGHT,
  PROFILE_IMAGE_URL,
  PROFILE_IMAGE_WIDTH,
  routeMetadata,
  SITE_URL,
} from '../src/seo.js';

const distDir = path.resolve('dist');
const ssrFile = path.resolve('.prerender/prerender-entry.js');
const routes = Object.keys(routeMetadata).filter((pathname) => !routeMetadata[pathname].noindex);

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function metadataHead(pathname) {
  const page = routeMetadata[pathname];
  const pageUrl = absoluteUrl(pathname);
  const ogType = page.type === 'ProfilePage' ? 'profile' : 'website';
  const structuredData = JSON.stringify(createStructuredData(pathname)).replaceAll('<', '\\u003c');

  return `
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="author" content="Foysal Ahamed" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${pageUrl}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Foysal Ahamed" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:image" content="${PROFILE_IMAGE_URL}" />
    <meta property="og:image:alt" content="${escapeHtml(PROFILE_IMAGE_ALT)}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="${PROFILE_IMAGE_WIDTH}" />
    <meta property="og:image:height" content="${PROFILE_IMAGE_HEIGHT}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${PROFILE_IMAGE_URL}" />
    <meta name="twitter:image:alt" content="${escapeHtml(PROFILE_IMAGE_ALT)}" />
    <script type="application/ld+json" data-portfolio-jsonld="true">${structuredData}</script>`;
}

if (!fs.existsSync(ssrFile)) {
  throw new Error(`Missing prerender bundle: ${ssrFile}`);
}

const { renderRoute } = await import(pathToFileURL(ssrFile).href);
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

for (const pathname of routes) {
  const rendered = renderRoute(pathname);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta name="description"[\s\S]*?>/i, '')
    .replace(/<meta name="author"[\s\S]*?>/i, '')
    .replace(/<meta name="robots"[\s\S]*?>/i, '')
    .replace(/<link rel="canonical"[\s\S]*?>/i, '')
    .replace(/<meta property="og:[^"]+"[^>]*>/gi, '')
    .replace(/<meta name="twitter:[^"]+"[^>]*>/gi, '')
    .replace(/<\/head>/i, `${metadataHead(pathname)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);

  if (!html.includes(`<div id="root">${rendered}</div>`)) {
    throw new Error(`Could not insert prerendered content for ${pathname}`);
  }

  const outputPath = pathname === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, pathname.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html);
}

const notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/i, '<title>Page Not Found | Foysal Ahamed</title>')
  .replace(/<meta name="description"[\s\S]*?>/i, '')
  .replace(/<meta name="robots"[\s\S]*?>/i, '<meta name="robots" content="noindex, follow" />')
  .replace(/<link rel="canonical"[\s\S]*?>/i, '')
  .replace(/<meta property="og:[^"]+"[^>]*>/gi, '')
  .replace(/<meta name="twitter:[^"]+"[^>]*>/gi, '')
  .replace('<div id="root"></div>', `<div id="root">${renderRoute('/404')}</div>`);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
fs.rmSync(path.resolve('.prerender'), { recursive: true, force: true });
