import React, { useEffect, useState } from 'react';
import { GithubIcon, LinkedinIcon, FacebookIcon } from './Icons';
import { Mail } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Beyond', href: '#beyond' },
  { label: 'Contact', href: '#contact' }
];

export default function Footer({ onOpenCV }) {
  const [dhakaTime, setDhakaTime] = useState('');
  const year = new Date().getFullYear();

  useEffect(() => {
    const tick = () => {
      try {
        setDhakaTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Dhaka',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }).format(new Date())
        );
      } catch {
        setDhakaTime('GMT+6');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="ed-divider bg-[var(--surface)] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--line)]">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[var(--cyan-deep)] text-white dark:text-[#061317] flex items-center justify-center font-serif-italic font-bold">
                FA
              </span>
              <span className="text-lg text-[var(--ink)]">
                <strong className="font-bold">{personalData.firstName}</strong>{' '}
                <em className="font-serif-italic text-cyan-accent text-xl">
                  {personalData.lastName}
                </em>
              </span>
            </div>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed max-w-xs">
              Full-Stack Web Developer (Django &amp; React) &amp; Computer Networks student at{' '}
              {personalData.institution}.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-3 space-y-3">
            <h3 className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[var(--ink-2)]">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="hover:text-cyan-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* More */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
              More
            </h3>
            <ul className="space-y-2 text-sm text-[var(--ink-2)]">
              <li>
                <button
                  type="button"
                  onClick={onOpenCV}
                  className="hover:text-cyan-accent transition-colors cursor-pointer"
                >
                  Download CV
                </button>
              </li>
              <li>
                <a
                  href={`${personalData.github}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-accent transition-colors"
                >
                  All Repositories
                </a>
              </li>
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleNav(e, '#hero')}
                  className="hover:text-cyan-accent transition-colors"
                >
                  Back to top
                </a>
              </li>
            </ul>
          </div>

          {/* Local Time Dhaka */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
              Local time · Dhaka
            </h3>
            <div className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)]">
              <div className="font-mono-meta text-2xl font-semibold text-[var(--ink)] tracking-tight">
                {dhakaTime || '--:--:--'}
              </div>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                {personalData.location} (GMT+6)
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <p>
            © {year} <strong className="text-[var(--ink)]">{personalData.name}</strong>. All rights
            reserved.
          </p>
          <p className="font-mono-meta">Full-Stack Web Developer · Computer Networks · DIU CSE</p>
        </div>
      </div>
    </footer>
  );
}
