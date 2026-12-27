const BASE_URL = 'https://foysalahamed.vercel.app';
const IMAGE_URL = `${BASE_URL}/assets/images/foysal-website-hero.jpg`;

export const routeMetadata = {
  '/': {
    title: 'Foysal Ahamed | Software Developer & Full Stack Developer',
    description: 'Foysal Ahamed is a software developer based in Chattogram, Bangladesh, specializing in Laravel, React.js and full-stack web development. Explore his portfolio, projects and professional experience.',
    type: 'ProfilePage',
  },
  '/about': {
    title: 'About Foysal Ahamed | Software Developer',
    description: 'Learn about Foysal Ahamed, a software developer in Chattogram, Bangladesh, including his background, technology stack and professional experience.',
    type: 'ProfilePage',
  },
  '/projects': {
    title: 'Projects by Foysal Ahamed | Software Developer',
    description: 'Explore projects and open-source work by Foysal Ahamed, featuring modern web applications and full-stack development.',
    type: 'CollectionPage',
  },
  '/contact': {
    title: 'Contact Foysal Ahamed | Software Developer',
    description: 'Contact Foysal Ahamed for software development conversations, collaboration opportunities and professional enquiries.',
    type: 'ContactPage',
  },
  '/book-call': {
    title: 'Book a Call with Foysal Ahamed',
    description: 'Schedule a call with Foysal Ahamed to discuss software development projects, opportunities or professional collaboration.',
    type: 'ContactPage',
  },
  '/uses': {
    title: 'Tools Used by Foysal Ahamed | Developer Setup',
    description: 'Review the software, development tools and platforms used by Foysal Ahamed to build and ship digital products.',
    type: 'WebPage',
  },
  '/library': {
    title: 'Foysal Ahamed | Developer Library',
    description: 'Explore developer resources, repositories and learning resources collected by Foysal Ahamed.',
    type: 'CollectionPage',
  },
  '/blog': {
    title: 'Blog | Foysal Ahamed',
    description: 'Stay tuned. Magic is happening',
    type: 'Blog',
  },
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', url);
}

function setStructuredData(pathname) {
  const page = routeMetadata[pathname] || routeMetadata['/'];
  const personId = `${BASE_URL}/#person`;
  const websiteId = `${BASE_URL}/#website`;
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': personId,
      name: 'Foysal Ahamed',
      url: BASE_URL,
      image: `${BASE_URL}/assets/images/foysal.png`,
      jobTitle: 'Junior Software Engineer',
      description: 'Software developer based in Chattogram, Bangladesh, with experience in Laravel, PHP, React.js, Next.js and full-stack web development.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chattogram',
        addressCountry: 'BD',
      },
      knowsAbout: ['Laravel', 'PHP', 'JavaScript', 'React.js', 'Next.js', 'NestJS', 'MySQL', 'Docker', 'Amazon Web Services', 'Full-stack web development'],
      worksFor: {
        '@type': 'Organization',
        name: 'Wiki Tech BD',
        url: 'https://wikitechbd.com/',
      },
      sameAs: [
        'https://github.com/foysalahamed2002/',
        'https://www.linkedin.com/in/foysalahamed2002',
        'https://dev.to/foysalahamed2002',
        'https://x.com/foysalahamed365',
        'https://www.facebook.com/foysalahamed2002',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      url: BASE_URL,
      name: 'Foysal Ahamed',
      description: 'Personal portfolio of Foysal Ahamed, software developer.',
      publisher: { '@id': personId },
      inLanguage: 'en',
    },
    {
      '@context': 'https://schema.org',
      '@type': page.type,
      '@id': pathname === '/' ? `${BASE_URL}/#webpage` : `${BASE_URL}${pathname}/#webpage`,
      url: `${BASE_URL}${pathname === '/' ? '/' : pathname}`,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      inLanguage: 'en',
    },
  ];

  let script = document.head.querySelector('script[data-portfolio-jsonld]');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.portfolioJsonld = 'true';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyRouteMetadata(pathname) {
  const page = routeMetadata[pathname] || routeMetadata['/'];
  const url = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;

  document.title = page.title;
  setCanonical(url);
  setMeta('name', 'description', page.description);
  setMeta('name', 'author', 'Foysal Ahamed');
  setMeta('name', 'robots', 'index, follow');

  setMeta('property', 'og:type', page.type === 'ProfilePage' ? 'profile' : 'website');
  setMeta('property', 'og:site_name', 'Foysal Ahamed');
  setMeta('property', 'og:locale', 'en_US');
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:title', page.title);
  setMeta('property', 'og:description', page.description);
  setMeta('property', 'og:image', IMAGE_URL);
  setMeta('property', 'og:image:alt', 'Foysal Ahamed, software developer');

  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', page.title);
  setMeta('name', 'twitter:description', page.description);
  setMeta('name', 'twitter:image', IMAGE_URL);
  setMeta('name', 'twitter:image:alt', 'Foysal Ahamed, software developer');
  setStructuredData(pathname);
}
