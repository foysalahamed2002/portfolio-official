
import './App.css';
import './Font.css';
import './Output.css';
import About from './components/About.jsx';
import Index from './components/Index.jsx';
import BookCall from './components/BookCall.jsx';

import { BrowserRouter, Routes, Route } from "react-router";
function App() {
 
  return (
    <>
     <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/book-call" element={<BookCall />} />
    </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
