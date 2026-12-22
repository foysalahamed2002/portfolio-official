import {
  SiGithub,
  SiInstagram,
  SiLinkedin,
  SiX
} from 'react-icons/si';
import { FaDev } from "react-icons/fa";
import { Link } from 'react-router-dom';
import './Footer.css';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/foysalahamed2002/', icon: SiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/foysalahamed2002/', icon: SiLinkedin },
  { label: 'Dev', href: 'https://www.dev.to/foysalahamed2002', icon: FaDev },
  { label: 'X', href: 'https://x.com/foysalahamed365', icon: SiX },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: SiInstagram },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-card">
          <div className="site-footer-brand">
            <Link className="site-footer-logo" to="/" aria-label="Foysal Ahamed home">
              FOYSAL AHAMED
            </Link>
            <p>
              Building digital experiences that matter, one line of code at a time.
              Crafting interfaces that feel alive, solving problems that make a
              difference, and turning ideas into reality. Every pixel has a purpose.
            </p>
          </div>

          <nav className="site-footer-column" aria-label="General">
            <h2>General</h2>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/uses">Uses</Link>
          </nav>

          <nav className="site-footer-column" aria-label="About">
            <h2>About</h2>
            <Link to="/about">About Me</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/book-call">Book a Call</Link>
          </nav>

          <div className="site-footer-column">
            <h2>Connect</h2>
            <a href="mailto:foysalahamed.dev@gmail.com">
              Email Me
            </a>
            <a href="https://wa.me/+8801885486158" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="https://m.me/foysalahamed2002" target="_blank" rel="noreferrer">
              Massenger
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© {new Date().getFullYear()} FOYSAL AHAMED. ALL RIGHTS RESERVED.</p>
        <ul aria-label="Social media">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
