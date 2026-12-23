import React from 'react';
import { Code2, Briefcase, Users, Network } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const icons = [Code2, Briefcase, Users, Network];

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-24 ed-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Journey</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            My journey
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            My <em className="font-serif-italic text-cyan-accent font-normal">Experience</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-xl">
            Full-stack software builds, university leadership, and continuous learning in Computer Networks.
          </p>
        </div>

        {/* Centered Alternating Timeline (matches razib-miah.vercel.app .tl) */}
        <div className="relative space-y-8 lg:space-y-10">
          {/* Vertical center rail on lg, left rail on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-5 lg:left-1/2 lg:-translate-x-px top-4 bottom-4 w-px bg-[var(--line-strong)]"
          />

          {personalData.experience.map((exp, idx) => {
            const Icon = icons[idx % icons.length];
            const isLeft = idx % 2 === 0;

            return (
              <article
                key={exp.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6"
              >
                {/* Center Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-5 lg:left-1/2 -translate-x-1/2 top-7 lg:top-1/2 lg:-translate-y-1/2 w-10 h-10 rounded-full bg-[var(--surface)] border-2 border-[var(--cyan)] text-cyan-accent flex items-center justify-center z-10 shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Alternating Card */}
                <div
                  className={`pl-14 lg:pl-0 ${
                    isLeft
                      ? 'lg:col-span-5 lg:col-start-1'
                      : 'lg:col-span-5 lg:col-start-8'
                  }`}
                >
                  <div className="ed-card rounded-3xl p-6 sm:p-7 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-[11px] uppercase tracking-wider text-cyan-accent font-semibold">
                        {exp.category}
                      </span>
                      <span className="font-mono-meta text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                        <i className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] inline-block" />
                        {exp.date}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif-display text-2xl text-[var(--ink)]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--ink-2)] mt-0.5">{exp.org}</p>
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-[var(--line)]">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[13.5px] text-[var(--ink-2)] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tags.map((t) => (
                        <li
                          key={t}
                          className="font-mono-meta text-[11px] px-2.5 py-0.5 rounded-md bg-[var(--surface-soft)] text-[var(--ink-2)] border border-[var(--line)]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Opposite Side Ghost Label (matches .tl-side) */}
                <div
                  aria-hidden="true"
                  className={`hidden lg:flex items-center ${
                    isLeft
                      ? 'lg:col-span-5 lg:col-start-8 justify-start pl-4'
                      : 'lg:col-span-5 lg:col-start-1 justify-end pr-4 lg:row-start-1'
                  }`}
                >
                  <span className="font-serif-display text-5xl text-[var(--cyan)] opacity-15 select-none">
                    {exp.side}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
