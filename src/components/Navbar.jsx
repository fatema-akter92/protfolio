import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Research', href: '#research' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Internship', href: '#internship' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Beyond', href: '#beyond' }
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = [...navLinks.map((l) => l.href.slice(1)), 'contact'];
      const pos = window.scrollY + 150;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= pos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg)]/88 backdrop-blur-md border-b border-[var(--line)] py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Monogram — no photo needed */}
        <a
          href="#hero"
          onClick={(e) => scrollTo(e, '#hero')}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <span className="w-9 h-9 rounded-xl bg-[var(--cyan-deep)] text-white dark:text-[#061317] flex items-center justify-center font-serif-italic text-lg font-bold tracking-tight transition-transform duration-200 group-hover:-rotate-3">
            FA
          </span>
          <span className="text-[19px] tracking-tight text-[var(--ink)]">
            <strong className="font-bold">{personalData.firstName}</strong>{' '}
            <em className="font-serif-italic text-cyan-accent text-[21px]">
              {personalData.lastName}
            </em>
          </span>
        </a>

        {/* Desktop Floating Pill Navigation */}
        <nav
          aria-label="Sections"
          className="hidden xl:flex items-center gap-0.5 px-1.5 py-1.5 rounded-full bg-[var(--surface)]/92 border border-[var(--line)] shadow-[var(--shadow-sm)] backdrop-blur-md"
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--cyan-soft)] text-cyan-accent font-semibold'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--line-strong)] flex items-center justify-center transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[13px] font-semibold hover:bg-[var(--cyan-deep)] hover:text-white transition-colors duration-200"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 status-dot" />
            <span>Hire Me</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            className="xl:hidden w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] flex items-center justify-center cursor-pointer"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {isOpen && (
        <div className="xl:hidden mx-4 mt-2.5 p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-md)]">
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-1">
            {[...navLinks, { name: 'Contact', href: '#contact' }].map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--cyan-soft)] text-cyan-accent font-semibold'
                        : 'text-[var(--ink-2)] hover:bg-[var(--surface-soft)]'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
