
import './App.css';
import './Font.css';
import './Output.css';
import { lazy, Suspense } from 'react';
import Index from './components/Index.jsx';

import { BrowserRouter, Routes, Route } from "react-router";

const About = lazy(() => import('./components/About.jsx'));
const BookCall = lazy(() => import('./components/BookCall.jsx'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/book-call" element={<BookCall />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
