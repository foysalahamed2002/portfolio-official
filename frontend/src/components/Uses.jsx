import Navbar from './Navbar';
import {
  Si1Password,
  SiArc,
  SiClaude,
  SiDocker,
  SiFramer,
  SiGithub,
  SiGooglegemini,
  SiHuggingface,
  SiLinear,
  SiLinkedin,
  SiNotion,
  SiObsidian,
  SiOpenai,
  SiFacebook,
  SiInstagram,
  SiVercel,
  SiX,
} from 'react-icons/si';
import './Uses.css';

const toolSections = [
  {
    number: '01',
    eyebrow: 'SOFTWARE',
    title: 'Dev tools',
    description:
      'A carefully picked setup for designing, building, and shipping dependable digital products. These are the tools I reach for throughout my day.',
    items: [
      { name: 'VS Code', detail: 'Primary IDE', mark: 'VS', color: '#4aa9f5', href: 'https://code.visualstudio.com/' },
      { name: 'Cursor', detail: 'AI code editor', mark: 'C', color: '#f4f4f5', href: 'https://cursor.com/' },
      { name: 'Antigravity', detail: 'AI Code Editor', iconSrc: '/assets/icons/antigravity.svg', color: '#63a7ff', href: 'https://antigravity.google/' },
      { name: 'Arc', detail: 'Web browser', icon: SiArc, color: '#f2a4ff', href: 'https://arc.net/' },
      { name: 'Linear', detail: 'Project tracking', icon: SiLinear, color: '#a99bff', href: 'https://linear.app/' },
      { name: 'GitHub', detail: 'Code hosting', icon: SiGithub, color: '#f4f4f5', href: 'https://github.com/' },
      { name: 'Vercel', detail: 'Deployment', icon: SiVercel, color: '#f4f4f5', href: 'https://vercel.com/' },
      { name: 'Docker', detail: 'Containerization', icon: SiDocker, color: '#f28b72', href: 'https://www.docker.com/' },
      { name: 'Framer', detail: 'No-code sites', icon: SiFramer, color: '#a99bff', href: 'https://www.framer.com/' },
      { name: 'Obsidian', detail: 'Personal notes', icon: SiObsidian, color: '#a98bff', href: 'https://obsidian.md/' },
      { name: 'Notion', detail: 'Workspace', icon: SiNotion, color: '#f4f4f5', href: 'https://www.notion.so/' },
      { name: '1Password', detail: 'Security', icon: Si1Password, color: '#8fa7ff', href: 'https://1password.com/' },
    ],
  },
  {
    number: '02',
    eyebrow: 'INTEGRATIONS',
    title: 'AI & socials',
    description:
      'The platforms I use to learn, create, and stay connected. A mix of AI assistants, inspiration, and communities that support my everyday workflow.',
    items: [
      { name: 'ChatGPT', detail: 'AI assistant', icon: SiOpenai, color: '#76d7b1', href: 'https://chatgpt.com/' },
      { name: 'Claude', detail: 'AI assistant', icon: SiClaude, color: '#e69a72', href: 'https://claude.ai/' },
      { name: 'OpenCode', detail: 'AI coding agent', iconSrc: '/assets/icons/opencode.svg', color: '#d7d9d8', href: 'https://opencode.ai/' },
      { name: 'Gemini', detail: 'Multimodal AI', icon: SiGooglegemini, color: '#8da7ff', href: 'https://gemini.google.com/' },
      { name: 'Hugging Face', detail: 'AI models', icon: SiHuggingface, color: '#f6c95d', href: 'https://huggingface.co/' },
      { name: 'LinkedIn', detail: 'Professional network', icon: SiLinkedin, color: '#62a9ef', href: 'https://www.linkedin.com/' },
      { name: 'Facebook', detail: 'Social media', icon: SiFacebook, color: '#4267B2', href: 'https://www.facebook.com/' },
      { name: 'X', detail: 'Tech Twitter', icon: SiX, color: '#f4f4f5', href: 'https://x.com/' },
      { name: 'Instagram', detail: 'Social media', icon: SiInstagram, color: '#e4405f', href: 'https://www.instagram.com/' },
    ],
  },
];

function Uses() {
  return (
    <div className="uses-page">
      <Navbar />

      <main className="uses-main">
        <header className="uses-header">
          <div>
            <p className="uses-kicker"><span /> System inventory</p>
            <h1>Uses<span>.</span></h1>
          </div>
          <p className="uses-intro">
            A curated list of software and tools I use to design, build, and ship products.
          </p>
          <span className="uses-header-index" aria-hidden="true">FA / 01</span>
        </header>

        <div className="uses-sections">
          {toolSections.map((section) => (
            <section className="uses-section" key={section.number} aria-labelledby={`uses-title-${section.number}`}>
              <div className="uses-section-copy">
                <p className="uses-section-eyebrow">
                  <span>{section.number}</span> {section.eyebrow}
                </p>
                <h2 id={`uses-title-${section.number}`}>{section.title}</h2>
                <p className="uses-section-description">{section.description}</p>
              </div>
              <div className="uses-tool-grid">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      className="uses-tool-card"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.name}, ${item.detail} (opens in a new tab)`}
                      key={item.name}
                    >
                      <span className="uses-tool-mark" style={{ '--tool-color': item.color }} aria-hidden="true">
                        {Icon
                          ? <Icon />
                          : item.iconSrc
                            ? <img src={item.iconSrc} alt="" aria-hidden="true" />
                            : <span className="uses-tool-letter">{item.mark}</span>}
                      </span>
                      <span className="uses-tool-name">{item.name}</span>
                      <span className="uses-tool-detail">{item.detail}</span>
                      <span className="uses-tool-arrow" aria-hidden="true">↗</span>
                    </a>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Uses;
