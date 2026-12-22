import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import './Projects.css';

const projects = [
  {
    name: 'Berry Parking',
    category: 'Marketplace',
    year: '2025',
    description: 'A UK smart-parking marketplace connecting drivers with private parking spaces through live inventory and real-time booking.',
    image: '/assets/images/berryparking.png',
    tech: ['Next.js', 'TypeScript', 'MySQL', 'AWS'],
    href: 'https://berryparking.com/',
    accent: '#8b5cf6',
  },
  {
    name: 'Muslim Hall',
    category: 'Social',
    year: '2024',
    description: 'A community social platform for creating posts, joining contests, publishing blogs, and growing meaningful conversations.',
    image: '/assets/images/muslim-hall-1.png',
    tech: ['Laravel', 'React.js', 'Inertia.js', 'MySQL','AWS'],
    href: 'https://muslimhall.com/',
    accent: '#47afa1',
  },
  {
    name: 'Total Biz POS',
    category: 'SaaS',
    year: '2024',
    description: 'A Bangladesh-ready POS and inventory platform with VAT reporting, mobile banking, courier workflows, and local commerce tools.',
    image: '/assets/images/totalbizpos.png',
    tech: ['Laravel', 'Inertia.js', 'React.js', 'AWS'],
    href: 'https://totalbizpos.com/',
    accent: '#ed9b55',
  },
  {
    name: 'Zencore',
    category: 'Commerce',
    year: '2023',
    description: 'A complete ecommerce experience with streamlined product discovery, checkout, and store management.',
    image: '/assets/images/zencore.gif',
    tech: ['Laravel', 'React','Inertia.js', 'MySQL', 'Docker'],
    href: 'https://zencore.ekramahmed.com/',
    accent: '#fc815c',
  },
  // {
  //   name: 'E Bazar',
  //   category: 'Commerce',
  //   year: '2023',
  //   description: 'A modern multi-vendor shopping platform built around simple browsing, purchasing, and seller operations.',
  //   image: '/assets/images/e-bazar.png',
  //   tech: ['Laravel', 'JavaScript', 'MySQL'],
  //   href: '',
  //   accent: '#64b5f6',
  // },
  // {
  //   name: 'EazyGrad',
  //   category: 'Education',
  //   year: '2023',
  //   description: 'An education-focused digital platform that helps students discover guidance, resources, and the right next step.',
  //   image: '/assets/images/eazygrad.webp',
  //   tech: ['Laravel', 'React', 'Tailwind CSS'],
  //   href: '',
  //   accent: '#e6b85c',
  // },
];

const filters = ['All', ...new Set(projects.map((project) => project.category))];

function Arrow({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.title = 'Projects — Foysal Ahamed';
  }, []);

  const visibleProjects = projects.filter((project) => {
    const matchesFilter = activeFilter === 'All' || project.category === activeFilter;
    const haystack = `${project.name} ${project.description} ${project.tech.join(' ')}`.toLowerCase();
    return matchesFilter && haystack.includes(search.trim().toLowerCase());
  });

  return (
    <div className="projects-page">
      <Navbar />

      <main className="projects-main">
        <header className="projects-header">
          <div className="projects-header-top">
            <p className="projects-kicker"><span /> Selected work</p>
            <span className="projects-index" aria-hidden="true">2023 — 2025</span>
          </div>

          <div className="projects-title-row">
            <h1>Projects<span>.</span></h1>
            <p>
              A collection of digital products, platforms, and experiments
              I’ve designed and built for real users.
            </p>
          </div>

          <div className="projects-toolbar">
            <div className="projects-filters" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  type="button"
                  className={activeFilter === filter ? 'active' : ''}
                  onClick={() => setActiveFilter(filter)}
                  key={filter}
                >
                  {filter}
                  {filter !== 'All' && (
                    <span>{projects.filter((project) => project.category === filter).length}</span>
                  )}
                </button>
              ))}
            </div>

            <label className="projects-search">
              <span className="sr-only">Search projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search"
              />
            </label>
          </div>
        </header>

        <section className="projects-grid" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <div
                className="project-card-media"
                style={{ '--project-accent': project.accent }}
              >
                <div className="project-card-number">/{String(index + 1).padStart(2, '0')}</div>
                <img src={project.image} alt={`${project.name} preview`} loading="lazy" />
                {project.href ? (
                  <a
                    className="project-card-launch"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.name} (opens in a new tab)`}
                  >
                    <Arrow size={20} />
                  </a>
                ) : (
                  <span className="project-card-status">In archive</span>
                )}
              </div>

              <div className="project-card-copy">
                <div className="project-card-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
                <ul aria-label={`${project.name} technologies`}>
                  {project.tech.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {visibleProjects.length === 0 && (
            <div className="projects-empty">
              <p>No projects found</p>
              <button type="button" onClick={() => { setSearch(''); setActiveFilter('All'); }}>
                Reset filters
              </button>
            </div>
          )}
        </section>

        <aside className="projects-cta">
          <p>Have a product in mind?</p>
          <Link to="/contact">
            Let’s build it <Arrow />
          </Link>
        </aside>
      </main>
    </div>
  );
}

export default Projects;
