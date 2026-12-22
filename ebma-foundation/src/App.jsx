import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Faq from './components/Faq';
import Motion from './components/Motion';
import Footer from './components/Footer';
import Donate from './pages/Donate';
import OurPartner from './pages/OurPartner';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import About from './pages/About';
import OurStory from './pages/OurStory';
import OurProgram from './pages/OurProgram';
import WhatWeDo from './pages/WhatWeDo';
import Blog from './pages/Blog';
import Resources from './pages/Resources';
import GetInvolved from './pages/GetInvolved';
import Contact from './pages/Contact';

export default function App() {
  const navigate = useNavigate();
  // Every donate button leads to the same page, so the required-field checks always apply.
  const openDonate = (amount) =>
    navigate(typeof amount === 'number' ? `/donate?amount=${amount}` : '/donate');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onOpenDonate={openDonate} />
      <main style={{ flex: 1 }}>
        <PageTransition>
          {(displayLocation) => (
            <>
            <Routes location={displayLocation}>
              <Route path="/" element={<Home onOpenDonate={openDonate} />} />
              <Route path="/about" element={<About onOpenDonate={openDonate} />} />
              <Route path="/health-care" element={<OurProgram kind="health" onOpenDonate={openDonate} />} />
              <Route path="/education" element={<OurProgram kind="education" onOpenDonate={openDonate} />} />
              <Route path="/our-program" element={<Navigate to="/health-care" replace />} />
              <Route path="/our-story" element={<OurStory onOpenDonate={openDonate} />} />
              <Route path="/what-we-do" element={<WhatWeDo onOpenDonate={openDonate} />} />
              <Route path="/blog" element={<Blog onOpenDonate={openDonate} />} />
              <Route path="/resources" element={<Resources onOpenDonate={openDonate} />} />
              <Route path="/get-involved" element={<GetInvolved />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/our-partner" element={<OurPartner />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
            <Faq path={displayLocation.pathname} />
            <Motion path={displayLocation.pathname} />
            </>
          )}
        </PageTransition>
      </main>
      <Footer onOpenDonate={openDonate} />
    </div>
  );
}
