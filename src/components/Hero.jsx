import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Download,
  MapPin,
  Mail,
  Network,
  Server,
  Cloud,
  ShieldCheck
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/portfolioData';

export default function Hero({ onOpenCV }) {
  const [timeStr, setTimeStr] = useState(() =>
    new Date()
      .toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      })
      .toLowerCase()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(
        new Date()
          .toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          })
          .toLowerCase()
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-mono-meta text-cyan-accent shadow-[var(--shadow-sm)]">
              <i className="w-2 h-2 rounded-full bg-[var(--cyan)] status-dot inline-block" />
              Available for roles · Major: {personalData.major}
            </span>

            <h1 className="font-serif-display text-5xl sm:text-7xl lg:text-[74px] leading-[0.98] tracking-tight text-[var(--ink)]">
              {personalData.firstName}{' '}
              <span className="font-serif-italic text-cyan-accent font-normal">
                {personalData.lastName}
              </span>
            </h1>

            <p className="text-lg sm:text-[21px] font-semibold text-[var(--ink)] leading-snug max-w-2xl">
              Full-Stack Web Developer | Computer Networks &amp; Cloud Infrastructure
            </p>

            <p className="text-base sm:text-[16.5px] text-[var(--ink-2)] leading-relaxed max-w-xl">
              Computer Science &amp; Engineering student majoring in Computer Networks — skilled in
              Full-Stack Web Development (Python, Django &amp; React) and actively transitioning into
              Network Architecture, Linux, and Cloud Infrastructure.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-mono-meta text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-accent" />
                {personalData.location}
              </span>
            </div>

            {/* CTA Buttons & Socials */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, 'projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--cyan-deep)] text-white dark:text-[#061317] text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCV}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)] text-sm font-semibold hover:border-[var(--cyan)] hover:text-cyan-accent transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Narrower & Taller System Blueprint Card with Animated Network Flow */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="ed-card rounded-3xl overflow-hidden w-full max-w-[440px]">
              {/* Top Console Bar */}
              <div className="px-5 py-3.5 border-b border-[var(--line)] bg-[var(--surface-soft)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--line-strong)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--line-strong)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--cyan)]" />
                  <span className="ml-2 font-mono-meta text-[11px] text-[var(--ink-muted)]">
                    fatema@node-diu ~ topology
                  </span>
                </div>
                <span className="font-mono-meta text-[11px] text-cyan-accent">
                  {timeStr}
                </span>
              </div>

              {/* Taller Body */}
              <div className="p-6 sm:p-7 space-y-6">
                <div className="rounded-2xl bg-[var(--bg)] border border-[var(--line)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      System Blueprint
                    </span>
                    <span className="font-mono-meta text-[11px] px-2.5 py-0.5 rounded-md bg-[var(--cyan-soft)] text-cyan-accent font-medium">
                      active · ipv4/tcp
                    </span>
                  </div>

                  {/* Clean SVG Topology Diagram with Animated Packet Flow */}
                  <svg
                    viewBox="0 0 360 164"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Network and backend system architecture diagram"
                  >
                    {/* Base Connections */}
                    <line x1="68" y1="82" x2="142" y2="40" stroke="var(--line-strong)" strokeWidth="1.5" />
                    <line x1="68" y1="82" x2="142" y2="124" stroke="var(--line-strong)" strokeWidth="1.5" />
                    <line x1="218" y1="40" x2="292" y2="82" stroke="var(--line-strong)" strokeWidth="1.5" />
                    <line x1="218" y1="124" x2="292" y2="82" stroke="var(--line-strong)" strokeWidth="1.5" />

                    {/* Animated Cyan Packet Flow */}
                    <line x1="68" y1="82" x2="142" y2="40" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
                    <line x1="218" y1="40" x2="292" y2="82" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
                    <line x1="68" y1="82" x2="142" y2="124" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
                    <line x1="218" y1="124" x2="292" y2="82" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />

                    {/* Node 1: Client / Edge */}
                    <g transform="translate(8,55)">
                      <rect width="68" height="54" rx="12" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.2" />
                      <text x="34" y="24" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">EDGE</text>
                      <text x="34" y="40" textAnchor="middle" fill="var(--ink-2)" fontSize="8.5" fontFamily="Schibsted Grotesk, sans-serif">Router / FW</text>
                    </g>

                    {/* Node 2: Django API */}
                    <g transform="translate(136,13)">
                      <rect width="88" height="54" rx="12" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.2" />
                      <text x="44" y="24" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">BACKEND</text>
                      <text x="44" y="40" textAnchor="middle" fill="var(--ink)" fontSize="8.5" fontFamily="Schibsted Grotesk, sans-serif">Django / DRF</text>
                    </g>

                    {/* Node 3: Security */}
                    <g transform="translate(136,97)">
                      <rect width="88" height="54" rx="12" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.2" />
                      <text x="44" y="24" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">SECURITY</text>
                      <text x="44" y="40" textAnchor="middle" fill="var(--ink-2)" fontSize="8.5" fontFamily="Schibsted Grotesk, sans-serif">Linux / ACL</text>
                    </g>

                    {/* Node 4: Cloud & DB */}
                    <g transform="translate(284,55)">
                      <rect width="68" height="54" rx="12" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.2" />
                      <text x="34" y="24" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">CLOUD</text>
                      <text x="34" y="40" textAnchor="middle" fill="var(--ink-2)" fontSize="8.5" fontFamily="Schibsted Grotesk, sans-serif">API &amp; SQL</text>
                    </g>
                  </svg>
                </div>

                {/* Four Core Pillar Badges */}
                <div className="grid grid-cols-2 gap-3 text-[12px]">
                  {[
                    { icon: Network, label: 'Network Architecture' },
                    { icon: Server, label: 'Django & REST APIs' },
                    { icon: Cloud, label: 'Cloud & Linux' },
                    { icon: ShieldCheck, label: 'Network Security' }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 px-3 py-3 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] font-medium"
                      >
                        <Icon className="w-3.5 h-3.5 text-cyan-accent shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Minimal Stats Strip */}
                <dl className="grid grid-cols-4 gap-2 pt-5 border-t border-[var(--line)] text-center">
                  <div>
                    <dd className="font-serif-display text-xl text-[var(--ink)]">31+</dd>
                    <dt className="font-mono-meta text-[9px] uppercase tracking-wider text-[var(--ink-muted)] mt-0.5">
                      Repos
                    </dt>
                  </div>
                  <div>
                    <dd className="font-serif-display text-xl text-[var(--ink)]">Networks</dd>
                    <dt className="font-mono-meta text-[9px] uppercase tracking-wider text-[var(--ink-muted)] mt-0.5">
                      Major
                    </dt>
                  </div>
                  <div>
                    <dd className="font-serif-display text-xl text-[var(--ink)]">Django</dd>
                    <dt className="font-mono-meta text-[9px] uppercase tracking-wider text-[var(--ink-muted)] mt-0.5">
                      Stack
                    </dt>
                  </div>
                  <div>
                    <dd className="font-serif-display text-xl text-[var(--ink)]">Open</dd>
                    <dt className="font-mono-meta text-[9px] uppercase tracking-wider text-[var(--ink-muted)] mt-0.5">
                      Status
                    </dt>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
