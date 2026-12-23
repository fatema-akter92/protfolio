import React from 'react';
import { personalData } from '../data/portfolioData';

export default function About({ onOpenCV }) {
  return (
    <section id="about" className="py-20 lg:py-24 ed-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching zip structure */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent">
              01 / Profile
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
              About <em className="font-serif-italic text-cyan-accent font-normal">Me</em>
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-muted)] max-w-md">
            Grounded in Full-Stack Web Development (Python, Django &amp; React) and growing in Computer Networks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Narrative Column — zero photo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="ed-card rounded-3xl p-7 sm:p-8 space-y-5">
              <p className="text-[17px] leading-relaxed text-[var(--ink)] font-medium">
                {personalData.shortBio}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
                {personalData.aboutMore}
              </p>

              {/* Clean Metadata Ledger */}
              <dl className="pt-5 border-t border-[var(--line)] space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Primary Focus
                  </dt>
                  <dd className="text-right font-semibold text-cyan-accent">
                    Full-Stack Web &amp; Networking
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Major
                  </dt>
                  <dd className="text-right font-semibold text-[var(--ink)]">
                    {personalData.major}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    University
                  </dt>
                  <dd className="text-right text-[var(--ink)] font-medium">
                    {personalData.institution}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Location
                  </dt>
                  <dd className="text-right text-[var(--ink-2)]">{personalData.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Languages
                  </dt>
                  <dd className="text-right text-[var(--ink-2)]">
                    {personalData.languages.map((l) => l.name).join(' · ')}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onOpenCV}
                className="w-full py-2.5 px-4 rounded-xl bg-[var(--cyan-soft)] text-cyan-accent text-sm font-semibold border border-[var(--cyan)]/25 hover:bg-[var(--cyan-deep)] hover:text-white transition-colors cursor-pointer"
              >
                Preview &amp; Download Full CV
              </button>
            </div>
          </div>

          {/* Right Core Focus Areas Grid */}
          <div className="lg:col-span-7">
            <div className="ed-card rounded-3xl p-7 sm:p-8 h-full">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--line)]">
                <h3 className="font-serif-display text-2xl text-[var(--ink)]">
                  Core Focus Areas
                </h3>
                <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                  01 — {String(personalData.domains.length).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalData.domains.map((domain) => (
                  <div
                    key={domain.code}
                    className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] hover:border-[var(--cyan)] transition-colors"
                  >
                    <span className="font-mono-meta text-[11px] font-semibold text-cyan-accent">
                      {domain.code}
                    </span>
                    <h4 className="text-[15px] font-bold text-[var(--ink)] mt-1">
                      {domain.title}
                    </h4>
                    <p className="text-[13px] text-[var(--ink-2)] mt-1 leading-relaxed">
                      {domain.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
