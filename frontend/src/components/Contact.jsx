import {
  FiArrowUpRight,
  FiBriefcase,
  FiCalendar,
  FiCode,
  FiMail,
  FiMessageCircle,
  FiFacebook
} from 'react-icons/fi';
import { SiGithub, SiLinkedin, SiX,SiWhatsapp } from 'react-icons/si';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import './Contact.css';

const contactLinks = [
  {
    label: 'Email me',
    detail: 'foysalahamed.dev@gmail.com',
    href: 'mailto:foysalahamed.dev@gmail.com',
    icon: FiMail,
  },
  // {
  //   label: 'GitHub',
  //   detail: 'foysalahamed2002',
  //   href: 'https://github.com/foysalahamed2002/',
  //   icon: SiGithub,
  // },
  {
    label: 'Whatsapp',
    detail: 'foysalahamed2002',
    href: 'https://wa.me/8801885486158',
    icon: SiWhatsapp,
  },
    {
    label: 'Massenger',
    detail: 'foysalahamed2002',
    href: 'https://m.me/foysalahamed2002',
    icon: FiMessageCircle,
  },
  {
    label: 'X',
    detail: '@foysalahamed365',
    href: 'https://x.com/foysalahamed365',
    icon: SiX,
  },
];

const findMeOnLinks = [
  {
    label: 'GitHub',
    detail: 'foysalahamed2002',
    href: 'https://github.com/foysalahamed2002/',
    icon: SiGithub,
  },
  {
    label: 'LinkedIn',
    detail: 'foysalahamed2002',
    href: 'https://www.linkedin.com/in/foysalahamed2002',
    icon: SiLinkedin,
  },
   {
    label: 'X',
    detail: '@foysalahamed365',
    href: 'https://x.com/foysalahamed365',
    icon: SiX,
  },
   {
    label: 'Facebook',
    detail: 'foysalahamed2002',
    href: 'https://www.facebook.com/foysalahamed2002',
    icon: FiFacebook,
  },
];

const opportunities = [
  {
    title: 'Build something together',
    description:
      'Have a product idea or a team that needs an extra pair of hands? Let’s turn the next big idea into something real.',
    action: 'Let’s talk',
    href: '/book-call',
    icon: FiBriefcase,
    featured: true,
  },
  {
    title: 'Book a call',
    description: 'Talk through a project, a role, or whatever you’re working on.',
    action: 'Choose a time',
    href: '/book-call',
    icon: FiCalendar,
  },
  {
    title: 'Send an email',
    description: 'Prefer writing? Share a few details and I’ll get back to you.',
    action: 'Email me',
    href: 'mailto:foysalahamed.dev@gmail.com',
    icon: FiMessageCircle,
  },
  {
    title: 'Explore my work',
    description: 'Take a look at the projects and things I’ve been building.',
    action: 'View projects',
    href: '/#work',
    icon: FiCode,
  },
];

function Contact() {
  return (
    <div className="contact-page">
      <Navbar />

      <main className="contact-main">
        <header className="contact-intro">
          <p className="contact-eyebrow">Contact</p>
          <h1>Let’s build something <span>great.</span></h1>
          <p className="contact-lead">
            Have a project, a role, or just a question? Pick whatever’s easiest
            and I’ll get back to you.
          </p>
        </header>

        <section className="contact-status" aria-label="Availability">
          <div className="contact-status-copy">
            <span className="contact-status-dot" aria-hidden="true" />
            <span>Open to new conversations</span>
          </div>
          <span className="contact-location">Chattogram, Bangladesh <span aria-hidden="true">·</span> GMT+6</span>
        </section>

        <section className="contact-section" aria-labelledby="contact-work-title">
          <h2 className="contact-section-title" id="contact-work-title">Work with me</h2>
          <div className="contact-opportunities">
            {opportunities.map(({ title, description, action, href, icon: Icon, featured }) => {
              const isExternal = href.startsWith('mailto:');
              const content = (
                <>
                  <span className="contact-opportunity-icon"><Icon aria-hidden="true" /></span>
                  <span className="contact-opportunity-copy">
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </span>
                  <span className="contact-opportunity-action">
                    {action}<FiArrowUpRight aria-hidden="true" />
                  </span>
                </>
              );

              return isExternal ? (
                <a
                  className={`contact-opportunity${featured ? ' is-featured' : ''}`}
                  href={href}
                  key={title}
                >
                  {content}
                </a>
              ) : (
                <Link
                  className={`contact-opportunity${featured ? ' is-featured' : ''}`}
                  to={href}
                  key={title}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </section>

        <section className="contact-section" aria-labelledby="contact-reach-title">
          <h2 className="contact-section-title" id="contact-reach-title">Reach me</h2>
          <div className="contact-links">
            {contactLinks.map(({ label, detail, href, icon: Icon }) => (
              <a
                className="contact-link-card"
                href={href}
                key={label}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
              >
                <span className="contact-link-icon"><Icon aria-hidden="true" /></span>
                <span className="contact-link-copy">
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </span>
                <FiArrowUpRight className="contact-link-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
        {/* Find me on sections */}
         <section className="contact-section" aria-labelledby="contact-reach-title">
          <h2 className="contact-section-title" id="contact-reach-title">Find me on</h2>
          <div className="contact-links">
            {findMeOnLinks.map(({ label, detail, href, icon: Icon }) => (
              <a
                className="contact-link-card"
                href={href}
                key={label}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
              >
                <span className="contact-link-icon"><Icon aria-hidden="true" /></span>
                <span className="contact-link-copy">
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </span>
                <FiArrowUpRight className="contact-link-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Contact;
