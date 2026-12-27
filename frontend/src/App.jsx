
import './App.css';
import './Font.css';
import './Output.css';
import { lazy, Suspense, useEffect } from 'react';
import Index from './components/Index.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';

import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { applyRouteMetadata } from './seo';

const About = lazy(() => import('./components/About.jsx'));
const BookCall = lazy(() => import('./components/BookCall.jsx'));
const Contact = lazy(() => import('./components/Contact.jsx'));
const Uses = lazy(() => import('./components/Uses.jsx'));
const Library = lazy(() => import('./components/Library.jsx'));
const Blog = lazy(() => import('./components/Blog.jsx'));
const Projects = lazy(() => import('./components/Projects.jsx'));
const NotFound = lazy(() => import('./components/NotFound.jsx'));

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

function AppContent() {
  const location = useLocation();
  useEffect(() => {
    applyRouteMetadata(location.pathname);
  }, [location.pathname]);
  const knownPaths = ['/', '/about', '/contact', '/book-call', '/uses', '/library', '/blog', '/projects', '/404'];
  const isNotFound = location.pathname === '/404' ||
    (location.pathname !== '/' &&
    !knownPaths.includes(location.pathname));

  return (
    <>
      {isNotFound && <Navbar />}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-call" element={<BookCall />} />
          <Route path="/uses" element={<Uses />} />
          <Route path="/library" element={<Library />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App
