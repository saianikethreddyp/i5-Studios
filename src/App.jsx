import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Home from './pages/Home';
import AllGallery from './pages/AllGallery';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <BackToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<AllGallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

export default App;
