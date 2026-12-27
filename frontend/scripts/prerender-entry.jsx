import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Index from '../src/components/Index.jsx';
import About from '../src/components/About.jsx';
import BookCall from '../src/components/BookCall.jsx';
import Contact from '../src/components/Contact.jsx';
import Uses from '../src/components/Uses.jsx';
import Library from '../src/components/Library.jsx';
import Blog from '../src/components/Blog.jsx';
import Projects from '../src/components/Projects.jsx';
import NotFound from '../src/components/NotFound.jsx';
import Navbar from '../src/components/Navbar.jsx';
import Footer from '../src/components/Footer.jsx';

const pages = {
  '/': Index,
  '/about': About,
  '/book-call': BookCall,
  '/contact': Contact,
  '/uses': Uses,
  '/library': Library,
  '/blog': Blog,
  '/projects': Projects,
  '/404': NotFound,
};

export function renderRoute(pathname) {
  const Page = pages[pathname] || NotFound;

  return renderToString(
    <MemoryRouter initialEntries={[pathname]}>
      {pathname === '/404'
        ? <><Navbar /><Page /><Footer /></>
        : <><Page /><Footer /></>}
    </MemoryRouter>,
  );
}
