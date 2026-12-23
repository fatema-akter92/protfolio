import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Research from './components/Research';
import Achievements from './components/Achievements';
import Internship from './components/Internship';
import Experience from './components/Experience';
import Education from './components/Education';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CVModal from './components/CVModal';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('fa-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      try {
        localStorage.setItem('fa-theme', 'dark');
      } catch {}
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      try {
        localStorage.setItem('fa-theme', 'light');
      } catch {}
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen editorial-bg text-[var(--ink)] flex flex-col">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="flex-1">
        <Hero onOpenCV={() => setIsCVModalOpen(true)} />
        <About onOpenCV={() => setIsCVModalOpen(true)} />
        <Skills />
        <Projects />
        <Research />
        <Achievements />
        <Internship />
        <Experience />
        <Education />
        <Beyond />
        <Contact />
      </main>

      <Footer onOpenCV={() => setIsCVModalOpen(true)} />

      <ScrollToTop />
      <CVModal isOpen={isCVModalOpen} onClose={() => setIsCVModalOpen(false)} />
    </div>
  );
}
