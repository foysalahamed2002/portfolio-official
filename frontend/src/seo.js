export const SITE_URL = 'https://foysalahamed.vercel.app';
export const PROFILE_IMAGE_URL = `${SITE_URL}/assets/images/foysal.png`;
export const PROFILE_IMAGE_ALT = 'Foysal Ahamed, Full Stack Software Developer from Chattogram, Bangladesh.';
export const PROFILE_IMAGE_WIDTH = 736;
export const PROFILE_IMAGE_HEIGHT = 981;
export const SOCIAL_PROFILES = [
  'https://github.com/foysalahamed2002/',
  'https://www.linkedin.com/in/foysalahamed2002/',
  'https://dev.to/foysalahamed2002',
  'https://x.com/foysalahamed365',
  'https://www.facebook.com/foysalahamed2002',
];

const SELECTED_PROJECTS = [
  {
    name: 'Berry Parking',
    description: 'A UK smart-parking marketplace connecting drivers with private parking spaces through live inventory and real-time booking.',
    url: 'https://berryparking.com/',
    technologies: ['Next.js', 'TypeScript', 'MySQL', 'AWS'],
  },
  {
    name: 'Muslim Hall',
    description: 'A community platform for creating posts, joining contests, publishing blogs, and growing meaningful conversations.',
    url: 'https://muslimhall.com/',
    technologies: ['Laravel', 'React.js', 'Inertia.js', 'MySQL', 'AWS'],
  },
  {
    name: 'Total Biz POS',
    description: 'A Bangladesh-ready POS and inventory platform with VAT reporting, mobile banking, courier workflows, and local commerce tools.',
    url: 'https://totalbizpos.com/',
    technologies: ['Laravel', 'Inertia.js', 'React.js', 'AWS'],
  },
  {
    name: 'Zencore',
    description: 'A complete ecommerce experience with streamlined product discovery, checkout, and store management.',
    url: 'https://zencore.ekramahmed.com/',
    technologies: ['Laravel', 'React', 'Inertia.js', 'MySQL', 'Docker'],
  },
];

export const routeMetadata = {
  '/': {
    title: 'Foysal Ahamed | Full Stack Software Developer in Chattogram',
    description: 'Foysal Ahamed is a Full Stack Software Developer in Chattogram, Bangladesh, building web applications with PHP, Laravel, React.js, Next.js, MySQL, and REST APIs.',
    type: 'ProfilePage',
    breadcrumb: 'Home',
  },
  '/about': {
    title: 'About Foysal Ahamed | Full Stack Developer in Bangladesh',
    description: 'Learn about Foysal Ahamed, a Full Stack Developer in Bangladesh based in Chattogram, working with PHP, Laravel, JavaScript, React.js, Next.js, MySQL, and REST APIs.',
    type: 'AboutPage',
    breadcrumb: 'About',
  },
  '/projects': {
    title: 'Projects by Foysal Ahamed | Web Development',
    description: 'Explore Foysal Ahamed’s selected web projects, including a parking marketplace, a community platform, point-of-sale and inventory software, and e-commerce applications.',
    type: 'CollectionPage',
    breadcrumb: 'Projects',
  },
  '/contact': {
    title: 'Contact Foysal Ahamed | Software Developer',
    description: 'Contact Foysal Ahamed, a software developer in Chattogram, Bangladesh, about software development, collaboration, or professional opportunities.',
    type: 'ContactPage',
    breadcrumb: 'Contact',
  },
  '/book-call': {
    title: 'Book a Call with Foysal Ahamed',
    description: 'Schedule a conversation with Foysal Ahamed about a software project, professional opportunity, or collaboration.',
    type: 'ContactPage',
    breadcrumb: 'Book a Call',
  },
  '/uses': {
    title: 'Developer Tools and Setup | Foysal Ahamed',
    description: 'Explore the development tools, software, and platforms Foysal Ahamed uses to build web applications.',
    type: 'WebPage',
    breadcrumb: 'Uses',
  },
  '/library': {
    title: 'Developer Library and Resources | Foysal Ahamed',
    description: 'Browse developer resources, AI coding skills, and learning materials collected by Foysal Ahamed.',
    type: 'CollectionPage',
    breadcrumb: 'Library',
  },
  '/blog': {
    title: 'Blog | Foysal Ahamed',
    description: 'Visit Foysal Ahamed’s blog. New articles and updates will be published here.',
    type: 'WebPage',
    breadcrumb: 'Blog',
  },
  '/404': {
    title: 'Page Not Found | Foysal Ahamed',
    description: 'The requested page could not be found.',
    type: 'WebPage',
    breadcrumb: 'Page Not Found',
    noindex: true,
  },
};

export function absoluteUrl(pathname) {
  return `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
}

export function createStructuredData(pathname) {
  const page = routeMetadata[pathname];
  if (!page || page.noindex) return null;

  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const imageId = `${PROFILE_IMAGE_URL}#profile-image`;
  const pageUrl = absoluteUrl(pathname);
  const pageId = `${pageUrl}#webpage`;
  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Foysal Ahamed',
      url: SITE_URL,
      image: { '@id': imageId },
      jobTitle: 'Full Stack Software Developer',
      description: 'Full Stack Software Developer based in Chattogram, Bangladesh, working with PHP, Laravel, JavaScript, React.js, Next.js, MERN stack technologies, MySQL, and REST APIs.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chattogram',
        addressCountry: 'BD',
      },
      knowsAbout: [
        'Full-stack software development',
        'PHP',
        'Laravel',
        'React.js',
        'Next.js',
        'JavaScript',
        'MySQL',
        'REST API development',
        'MERN stack development',
        'Node.js',
        'Express.js',
        'MongoDB',
        'DevOps',
        'Docker',
        'Amazon Web Services',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Wiki Tech BD',
        url: 'https://wikitechbd.com/',
      },
      sameAs: SOCIAL_PROFILES,
    },
    {
      '@type': 'ImageObject',
      '@id': imageId,
      url: PROFILE_IMAGE_URL,
      contentUrl: PROFILE_IMAGE_URL,
      width: PROFILE_IMAGE_WIDTH,
      height: PROFILE_IMAGE_HEIGHT,
      caption: PROFILE_IMAGE_ALT,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE_URL}/`,
      name: 'Foysal Ahamed',
      description: 'Portfolio of Foysal Ahamed, a full-stack software developer in Chattogram, Bangladesh.',
      publisher: { '@id': personId },
      inLanguage: 'en',
    },
    {
      '@type': ['WebPage', page.type],
      '@id': pageId,
      url: pageUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      ...(pathname === '/' ? { primaryImageOfPage: { '@id': imageId } } : {}),
      ...(pathname === '/' || pathname === '/about'
        ? { mainEntity: { '@id': personId } }
        : {}),
      ...(pathname === '/projects'
        ? {
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: SELECTED_PROJECTS.map((project, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                  '@type': 'CreativeWork',
                  name: project.name,
                  description: project.description,
                  url: project.url,
                  creator: { '@id': personId },
                  keywords: project.technologies,
                },
              })),
            },
          }
        : {}),
      ...(pathname === '/'
        ? {}
        : { breadcrumb: { '@id': `${pageId}#breadcrumb` } }),
      inLanguage: 'en',
    },
  ];

  if (pathname !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageId}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.breadcrumb,
          item: pageUrl,
        },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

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
  if (!url) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', url);
}

function setStructuredData(pathname) {
  let script = document.head.querySelector('script[data-portfolio-jsonld]');
  const data = createStructuredData(pathname);
  if (!data) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.portfolioJsonld = 'true';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyRouteMetadata(pathname) {
  const page = routeMetadata[pathname] || routeMetadata['/404'];
  const pageUrl = routeMetadata[pathname] && !page.noindex
    ? absoluteUrl(pathname)
    : null;

  document.title = page.title;
  setCanonical(pageUrl);
  setMeta('name', 'description', page.description);
  setMeta('name', 'author', 'Foysal Ahamed');
  setMeta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow');

  setMeta('property', 'og:type', page.type === 'ProfilePage' ? 'profile' : 'website');
  setMeta('property', 'og:site_name', 'Foysal Ahamed');
  setMeta('property', 'og:locale', 'en_US');
  if (pageUrl) {
    setMeta('property', 'og:url', pageUrl);
  } else {
    document.head.querySelector('meta[property="og:url"]')?.remove();
  }
  setMeta('property', 'og:title', page.title);
  setMeta('property', 'og:description', page.description);
  setMeta('property', 'og:image', PROFILE_IMAGE_URL);
  setMeta('property', 'og:image:alt', PROFILE_IMAGE_ALT);
  setMeta('property', 'og:image:type', 'image/png');
  setMeta('property', 'og:image:width', String(PROFILE_IMAGE_WIDTH));
  setMeta('property', 'og:image:height', String(PROFILE_IMAGE_HEIGHT));

  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', page.title);
  setMeta('name', 'twitter:description', page.description);
  setMeta('name', 'twitter:image', PROFILE_IMAGE_URL);
  setMeta('name', 'twitter:image:alt', PROFILE_IMAGE_ALT);
  setStructuredData(pathname);
}
