import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrFile = path.resolve('.prerender/prerender-entry.js');
const baseUrl = 'https://foysalahamed.vercel.app';
const imageUrl = `${baseUrl}/assets/images/foysal-website-hero.jpg`;

const routes = [
  ['/', 'Foysal Ahamed | Software Developer & Full Stack Developer', 'Foysal Ahamed is a software developer based in Chattogram, Bangladesh, specializing in Laravel, React.js and full-stack web development. Explore his portfolio, projects and professional experience.', 'ProfilePage'],
  ['/about', 'About Foysal Ahamed | Software Developer', 'Learn about Foysal Ahamed, a software developer in Chattogram, Bangladesh, including his background, technology stack and professional experience.', 'ProfilePage'],
  ['/projects', 'Projects by Foysal Ahamed | Software Developer', 'Explore projects and open-source work by Foysal Ahamed, featuring modern web applications and full-stack development.', 'CollectionPage'],
  ['/contact', 'Contact Foysal Ahamed | Software Developer', 'Contact Foysal Ahamed for software development conversations, collaboration opportunities and professional enquiries.', 'ContactPage'],
  ['/book-call', 'Book a Call with Foysal Ahamed', 'Schedule a call with Foysal Ahamed to discuss software development projects, opportunities or professional collaboration.', 'ContactPage'],
  ['/uses', 'Tools Used by Foysal Ahamed | Developer Setup', 'Review the software, development tools and platforms used by Foysal Ahamed to build and ship digital products.', 'WebPage'],
  ['/library', 'Foysal Ahamed | Developer Library', 'Explore developer resources, repositories and learning resources collected by Foysal Ahamed.', 'CollectionPage'],
  ['/blog', 'Blog | Foysal Ahamed', 'Stay tuned. Magic is happening', 'Blog'],
];

const personId = `${baseUrl}/#person`;
const websiteId = `${baseUrl}/#website`;

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function structuredData(pathname, title, description, type) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: 'Foysal Ahamed',
    url: baseUrl,
    image: `${baseUrl}/assets/images/foysal.png`,
    jobTitle: 'Junior Software Engineer',
    description: 'Software developer based in Chattogram, Bangladesh, with experience in Laravel, PHP, React.js, Next.js and full-stack web development.',
    address: { '@type': 'PostalAddress', addressLocality: 'Chattogram', addressCountry: 'BD' },
    knowsAbout: ['Laravel', 'PHP', 'JavaScript', 'React.js', 'Next.js', 'NestJS', 'MySQL', 'Docker', 'Amazon Web Services', 'Full-stack web development'],
    worksFor: { '@type': 'Organization', name: 'Wiki Tech BD', url: 'https://wikitechbd.com/' },
    sameAs: [
      'https://github.com/foysalahamed2002/',
      'https://www.linkedin.com/in/foysalahamed2002',
      'https://dev.to/foysalahamed2002',
      'https://x.com/foysalahamed365',
      'https://www.facebook.com/foysalahamed2002',
    ],
  };
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: baseUrl,
    name: 'Foysal Ahamed',
    description: 'Personal portfolio of Foysal Ahamed, software developer.',
    publisher: { '@id': personId },
    inLanguage: 'en',
  };
  const pageUrl = `${baseUrl}${pathname === '/' ? '/' : pathname}`;
  const webPage = {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': pathname === '/' ? `${baseUrl}/#webpage` : `${baseUrl}${pathname}/#webpage`,
    url: pageUrl,
    name: title,
    description,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    inLanguage: 'en',
  };
  return JSON.stringify([person, website, webPage]).replaceAll('<', '\\u003c');
}

function metadataHead(pathname, title, description, type) {
  const pageUrl = `${baseUrl}${pathname === '/' ? '/' : pathname}`;
  const ogType = type === 'ProfilePage' ? 'profile' : 'website';
  return `
    <title>${escapeHtml(title)}</title>
    <meta name="title" content="${escapeHtml(title)}" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="Foysal Ahamed" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${pageUrl}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Foysal Ahamed" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:alt" content="Foysal Ahamed, software developer" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${imageUrl}" />
    <meta name="twitter:image:alt" content="Foysal Ahamed, software developer" />
    <script type="application/ld+json" data-portfolio-jsonld="true">${structuredData(pathname, title, description, type)}</script>`;
}

if (!fs.existsSync(ssrFile)) {
  throw new Error(`Missing prerender bundle: ${ssrFile}`);
}

const { renderRoute } = await import(pathToFileURL(ssrFile).href);
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

for (const [pathname, title, description, type] of routes) {
  const rendered = renderRoute(pathname);
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  html = html.replace(/<meta name="title"[\s\S]*?>/i, '');
  html = html.replace(/<meta name="description"[\s\S]*?>/i, '');
  html = html.replace(/<meta name="author"[\s\S]*?>/i, '');
  html = html.replace(/<meta name="robots"[\s\S]*?>/i, '');
  html = html.replace(/<link rel="canonical"[\s\S]*?>/i, '');
  html = html.replace(/<meta property="og:[^"]+"[^>]*>/gi, '');
  html = html.replace(/<meta name="twitter:[^"]+"[^>]*>/gi, '');
  html = html.replace(/<\/head>/i, `${metadataHead(pathname, title, description, type)}\n  </head>`);
  html = html.replace(/<div id="root"><\/div>|<div id="root"><\/div>/, `<div id="root">${rendered}</div>`);

  if (pathname === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html);
  } else {
    const routeDir = path.join(distDir, pathname.slice(1));
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), html);
  }
}

const notFoundTemplate = template
  .replace(/<title>[\s\S]*?<\/title>/i, '')
  .replace(/<meta name="title"[\s\S]*?>/i, '')
  .replace(/<meta name="description"[\s\S]*?>/i, '')
  .replace(/<link rel="canonical"[\s\S]*?>/i, '')
  .replace(/<meta property="og:[^"]+"[^>]*>/gi, '')
  .replace(/<meta name="twitter:[^"]+"[^>]*>/gi, '')
  .replace(/<\/head>/i, `
    <title>Page Not Found | Foysal Ahamed</title>
    <meta name="robots" content="noindex, follow" />
  </head>`);
const notFoundBody = renderRoute('/404');
const notFoundHtml = notFoundTemplate.replace(/<div id="root"><\/div>/, `<div id="root">${notFoundBody}</div>`);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
fs.rmSync(path.resolve('.prerender'), { recursive: true, force: true });
