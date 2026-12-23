import React from 'react';
import { personalData } from '../data/portfolioData';

const logoMap = {
  DIU: '/logos/diu-logo.svg',
  MC: '/logos/milestone-logo.svg'
};

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-24 ed-divider bg-[var(--bg-alt)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Education</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            Academic background
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            My <em className="font-serif-italic text-cyan-accent font-normal">Education</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {personalData.education.map((edu) => {
            const logoSrc = logoMap[edu.abbr];
            return (
              <article
                key={edu.degree}
                className="ed-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-1.5 flex items-center justify-center shadow-[var(--shadow-sm)] shrink-0">
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={`${edu.institution} logo`}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="font-mono-meta text-xs font-bold text-cyan-accent">
                          {edu.abbr}
                        </span>
                      )}
                    </div>
                    <span className="font-mono-meta text-xs px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--ink-2)]">
                      {edu.period}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono-meta text-[11px] uppercase tracking-wider text-cyan-accent font-semibold">
                      {edu.major}
                    </p>
                    <h3 className="font-serif-display text-2xl sm:text-[28px] text-[var(--ink)] mt-1 leading-snug">
                      {edu.institution}{' '}
                      <span className="font-mono-meta text-xs px-2 py-0.5 rounded-md bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-muted)] align-middle">
                        {edu.abbr}
                      </span>
                    </h3>
                    <p className="text-sm font-semibold text-[var(--ink-2)] mt-1">{edu.degree}</p>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">{edu.place}</p>
                  </div>

                  <p className="text-[14.5px] text-[var(--ink-2)] leading-relaxed pt-2 border-t border-[var(--line)]">
                    {edu.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
