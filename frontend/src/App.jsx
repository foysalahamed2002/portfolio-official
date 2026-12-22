
import './App.css';
import './Font.css';
import './Output.css';
import { lazy, Suspense } from 'react';
import Index from './components/Index.jsx';
import Footer from './components/Footer.jsx';

import { BrowserRouter, Routes, Route } from "react-router";

const About = lazy(() => import('./components/About.jsx'));
const BookCall = lazy(() => import('./components/BookCall.jsx'));
const Contact = lazy(() => import('./components/Contact.jsx'));
const Uses = lazy(() => import('./components/Uses.jsx'));
const Library = lazy(() => import('./components/Library.jsx'));
const Projects = lazy(() => import('./components/Projects.jsx'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-call" element={<BookCall />} />
          <Route path="/uses" element={<Uses />} />
          <Route path="/library" element={<Library />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}

export default App
