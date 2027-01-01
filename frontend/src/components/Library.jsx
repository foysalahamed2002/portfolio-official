import { useState } from 'react';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookmark,
  FiCheck,
  FiCopy,
  FiHeadphones,
  FiMic,
  FiStar,
  FiZap,
} from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import Navbar from './Navbar';
import './Library.css';

const skills = [
  {
    name: 'grill-me',
    author: 'Matt Pocock',
    description: 'Interviews me relentlessly about a plan until every weak spot is out in the open.',
    command: 'npx skills add mattpocock/skills --skill grill-me',
    href: 'https://github.com/mattpocock/skills',
    icon: '✳',
  },
  {
    name: 'caveman',
    author: 'Julius Brussee',
    description: 'Makes the agent answer first, keep the useful details, and skip the fluff.',
    command: 'npx skills add JuliusBrussee/caveman --skill caveman',
    href: 'https://github.com/JuliusBrussee/caveman',
    icon: '⌘',
  },
  {
    name: 'impeccable',
    author: 'Paul Bakaus',
    description: 'A practical design toolkit for polishing interfaces, typography, and details.',
    command: 'npx skills add pbakaus/impeccable --skill impeccable',
    href: 'https://github.com/pbakaus/impeccable',
    icon: '◇',
  },
  {
    name: 'agent-skills',
    author: 'Addy Osmani',
    description: 'Reusable workflows and quality gates for the full software development lifecycle.',
    command: 'npx skills add addyosmani/agent-skills',
    href: 'https://github.com/addyosmani/agent-skills',
    icon: '▱',
    badge: '24 skills',
  },
  {
    name: 'apple-design',
    author: 'Emil Kowalski',
    description: 'Thoughtful design and motion guidance for interfaces that feel considered.',
    command: 'npx skills add emilkowalski/skills --skill apple-design',
    href: 'https://github.com/emilkowalski/skills',
    icon: '◉',
  },
];

const bookmarks = [
  {
    name: 'roadmap.sh',
    category: 'Guide',
    description: 'Step-by-step roadmaps for every developer role and skill.',
    domain: 'roadmap.sh',
    href: 'https://roadmap.sh/',
    art: 'roadmap',
    image: '/assets/images/roadmapSh.png',
  },
  {
    name: 'React Bits',
    category: 'Library',
    description: '200+ animated React components and effects. My profile cover started here.',
    domain: 'reactbits.dev',
    href: 'https://reactbits.dev/',
    art: 'react-bits',
    image: '/assets/images/react-bits.jpg',
  },
  {
    name: 'Shots',
    category: 'Generator',
    description: 'Turn plain screenshots into polished device mockups in seconds.',
    domain: 'shots.so',
    href: 'https://shots.so/',
    art: 'shots',
  },
  {
    name: 'Free for Developers',
    category: 'Directory',
    description: 'A long list of SaaS, PaaS, and IaaS tools with free tiers.',
    domain: 'free-for.dev',
    href: 'https://free-for.dev/',
    art: 'free-dev',
    image: '/assets/images/free-for-dev.png',
  },
];

const stats = [
  { label: 'AI Skills', value: '10', icon: FiZap, target: '#library-skills' },
  { label: 'Bookmarks', value: '26', icon: FiBookmark, target: '#library-bookmarks' },
  // { label: 'Music & Nasheeds', value: '21', icon: FiHeadphones, target: '#library-music' },
  // { label: 'Voiceovers', value: '30', icon: FiMic, target: '#library-voiceovers' },
];

function Library() {
  const [copiedCommand, setCopiedCommand] = useState('');
  const [copyError, setCopyError] = useState('');
  const [bookmarkHint, setBookmarkHint] = useState(false);

  const copyCommand = async (command) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(command);
      setCopyError('');
      window.setTimeout(() => setCopiedCommand(''), 1800);
    } catch {
      setCopyError('Could not copy the command. Please select and copy it manually.');
      setCopiedCommand('');
    }
  };

  return (
    <div className="library-page">
      <Navbar />

      <main className="library-main">
        <div className="library-topbar">
          <span className="library-wordmark">Library</span>
          <div className="library-bookmark-wrap">
            <button
              className="library-bookmark-button"
              type="button"
              onClick={() => setBookmarkHint((visible) => !visible)}
              aria-expanded={bookmarkHint}
            >
              <FiBookmark aria-hidden="true" />
              Bookmark this site
            </button>
            {bookmarkHint && (
              <span className="library-bookmark-hint" role="status">
                Press Ctrl+D (⌘D on Mac) to bookmark this page.
              </span>
            )}
          </div>
        </div>

        <section className="library-hero" aria-labelledby="library-title">
          <p className="library-count"><span /> 87 things I use, love and recommend</p>
          <h1 id="library-title">My library</h1>
          <p className="library-intro">
            The AI skills in my daily workflow, the sites I keep bookmarked, the
            nasheeds on repeat while I code, and the voiceovers I record.
          </p>
          <div className="library-stats">
            {stats.map(({ label, value, icon: Icon, target }) => (
              <a className="library-stat" href={target} key={label}>
                <Icon aria-hidden="true" />
                <strong>{value}</strong>
                <span>{label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="library-section" id="library-skills" aria-labelledby="library-skills-title">
          <div className="library-section-heading">
            <span className="library-section-icon"><FiZap aria-hidden="true" /></span>
            <div className="library-section-copy">
              <h2 id="library-skills-title">AI Skills</h2>
              <p>The agent skills I use in my agentic development workflow.</p>
            </div>
            <a className="library-section-link" href="#library-skills-grid">
              See all 10 <FiArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="library-skill-grid" id="library-skills-grid">
            {skills.map((skill) => (
              <article className="library-skill-card" key={skill.name}>
                <div className="library-skill-top">
                  <span className="library-skill-icon" aria-hidden="true">{skill.icon}</span>
                  <div className="library-skill-title">
                    <a href={skill.href} target="_blank" rel="noreferrer">
                      <span>/</span>{skill.name}<FiArrowUpRight aria-hidden="true" />
                    </a>
                    <p>by {skill.author}</p>
                  </div>
                  {skill.badge && <span className="library-pill">{skill.badge}</span>}
                </div>
                <p className="library-skill-description">{skill.description}</p>
                <div className="library-command">
                  <code><span>$</span> {skill.command}</code>
                  <button
                    type="button"
                    onClick={() => copyCommand(skill.command)}
                    aria-label={copiedCommand === skill.command
                      ? `Copied install command for ${skill.name}`
                      : `Copy install command for ${skill.name}`}
                  >
                    {copiedCommand === skill.command
                      ? <FiCheck aria-hidden="true" />
                      : <FiCopy aria-hidden="true" />}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {copyError && <p className="library-copy-error" role="status">{copyError}</p>}
        </section>

        <section className="library-section" id="library-bookmarks" aria-labelledby="library-bookmarks-title">
          <div className="library-section-heading">
            <span className="library-section-icon"><FiBookmark aria-hidden="true" /></span>
            <div className="library-section-copy">
              <h2 id="library-bookmarks-title">Bookmarks</h2>
              <p>Courses, tools and sites worth your time, plus the browser extensions I can’t live without.</p>
            </div>
            <a className="library-section-link" href="#library-bookmark-grid">
              See all 26 <FiArrowRight aria-hidden="true" />
            </a>
          </div>

          <article className="library-aerox">
            <div className="library-aerox-preview" aria-hidden="true">
              <div className="library-aerox-window">
                <div className="library-aerox-window-bar"><i /><i /><i /><span>main.cpp</span></div>
                <pre><code><span className="library-code-muted">#include</span> &lt;aerox/server.hpp&gt;{'\n\n'}<span className="library-code-purple">Server</span> app(8080);{'\n'}app.get(<span className="library-code-cyan">&quot;/hello&quot;</span>, handler);{'\n'}app.listen();</code></pre>
              </div>
              <span className="library-aerox-mark">C++</span>
            </div>
            <div className="library-aerox-copy">
              <div className="library-aerox-eyebrow"><SiGithub aria-hidden="true" /> Featured repository <span>Friend-built</span></div>
              <h3>Aerox</h3>
              <p className="library-aerox-byline">by Abthahi Ahmed</p>
              <p>
                A C++ web framework with a built-in view engine. File-system routing,
                reusable components, and an Express-inspired API make building web
                apps in C++ feel approachable.
              </p>
              <div className="library-aerox-tags">
                <span>C++</span>
                <span>File-system routing</span>
                <span>Built-in view engine</span>
              </div>
              <a href="https://github.com/abthahiahmed/aerox" target="_blank" rel="noreferrer">
                Explore on GitHub <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="library-featured">
            <div className="library-featured-art">
              <img src="/assets/images/mysql-for-developers.jpg" alt="MySQL for Developers book cover" />
              {/* <div className="library-course-screen">
                <span>Introduction</span>
                <strong>Course<br />introduction</strong>
                <small>MySQL for Developers</small>
              </div> */}
              {/* <div className="library-course-presenter" aria-hidden="true">MySQL<br />for developers</div> */}
            </div>
            <div className="library-featured-copy">
              <div className="library-featured-tags">
                <span><FiStar aria-hidden="true" /> Top pick</span>
                <span>Free course</span>
              </div>
              <h3>MySQL for Developers</h3>
              <p className="library-featured-byline">by Aaron Francis</p>
              <p>A complete, professional MySQL course that’s 100% free. Honestly, it should be premium.</p>
              <a href="https://planetscale.com/courses/mysql-for-developers" target="_blank" rel="noreferrer">
                Start the course <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </article>

          <div className="library-bookmark-grid" id="library-bookmark-grid">
            {bookmarks.map((bookmark) => (
              <a
                className="library-bookmark-card"
                href={bookmark.href}
                target="_blank"
                rel="noreferrer"
                key={bookmark.name}
              >
                <span className={`library-bookmark-art library-art-${bookmark.art}${bookmark.image ? ' library-bookmark-art-has-image' : ''}`}>
                  {bookmark.image && <img className="library-bookmark-image" src={bookmark.image} alt="" />}
                  <span className="library-bookmark-category">{bookmark.category}</span>
                  <strong>{bookmark.name}</strong>
                  <span className="library-art-caption">{bookmark.domain}</span>
                </span>
                <span className="library-bookmark-copy">
                  <strong>{bookmark.name}</strong>
                  <span>{bookmark.description}</span>
                  <small><FiBookmark aria-hidden="true" /> {bookmark.domain} <FiArrowUpRight aria-hidden="true" /></small>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* <section className="library-coming-soon" aria-label="More library categories">
          <span id="library-music"><FiHeadphones aria-hidden="true" /> Music &amp; Nasheeds <b>21</b></span>
          <span id="library-voiceovers"><FiMic aria-hidden="true" /> Voiceovers <b>30</b></span>
          <p>More favorites are being added to the library.</p>
        </section> */}
      </main>
    </div>
  );
}

export default Library;
