import React from 'react';
import { Briefcase, Calendar, Globe, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Internship() {
  return (
    <section id="internship" className="py-20 lg:py-24 ed-divider bg-[var(--bg-alt)]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Intern</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            Industry experience
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            My <em className="font-serif-italic text-cyan-accent font-normal">Internship</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-xl">
            Bridging academic engineering with production web development in a remote team environment.
          </p>
        </div>

        <div className="ed-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Role & Metadata Column */}
          <div className="lg:col-span-5 space-y-5 lg:border-r lg:border-[var(--line)] lg:pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--cyan-soft)] text-cyan-accent font-mono-meta text-xs font-semibold">
                <Globe className="w-3.5 h-3.5" />
                Remote
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] font-mono-meta text-xs">
                <Briefcase className="w-3.5 h-3.5 text-cyan-accent" />
                Internship
              </span>
            </div>

            <div>
              <h3 className="font-serif-display text-3xl sm:text-[34px] text-[var(--ink)] leading-tight">
                Web Development Intern
              </h3>
              <p className="text-base sm:text-lg font-semibold text-cyan-accent mt-1">
                CovalentX Technologies
              </p>
            </div>

            <dl className="space-y-2.5 pt-3 border-t border-[var(--line)] text-sm">
              <div className="flex items-center gap-2.5 text-[var(--ink-2)]">
                <Calendar className="w-4 h-4 text-cyan-accent shrink-0" />
                <span className="font-mono-meta text-xs sm:text-[13px]">
                  May 2026 – Jul 2026 · 3 mos
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[var(--ink-2)]">
                <MapPin className="w-4 h-4 text-cyan-accent shrink-0" />
                <span className="font-mono-meta text-xs sm:text-[13px]">
                  Remote · Bangladesh
                </span>
              </div>
            </dl>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--surface-soft)] border border-[var(--line-strong)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--cyan)] hover:text-cyan-accent transition-colors"
            >
              <span>View on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right Description & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3 text-[15px] sm:text-base text-[var(--ink-2)] leading-relaxed">
              <p className="text-[var(--ink)] font-medium">
                Working as a Web Development Intern at CovalentX Technologies, contributing to
                real-world projects while strengthening practical full-stack engineering skills.
              </p>
              <p>
                Focused on building and improving web applications, writing clean and functional
                code, and collaborating remotely with the team to deliver meaningful, working
                products that bridge academic knowledge with industry-level development.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Building & improving real-world web apps',
                'Writing clean, maintainable, functional code',
                'Remote team collaboration & delivery',
                'Turning academic concepts into working products'
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                  <span className="text-[13px] text-[var(--ink-2)] leading-snug">{point}</span>
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap gap-2 pt-2 border-t border-[var(--line)]">
              {['Web Development', 'Full-Stack', 'Clean Code', 'Remote Collaboration', 'Production Apps'].map(
                (tag) => (
                  <li
                    key={tag}
                    className="font-mono-meta text-[11px] px-3 py-1 rounded-full bg-[var(--surface-soft)] text-[var(--ink-2)] border border-[var(--line)]"
                  >
                    {tag}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
