import React from 'react';
import { FlaskConical, ArrowUpRight, Sparkles } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Research() {
  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="research" className="py-20 lg:py-24 ed-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Research</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            Ongoing investigations
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            My <em className="font-serif-italic text-cyan-accent font-normal">Research</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-2xl">
            Currently working on two active research studies alongside my undergraduate CSE coursework
            in Computer Networks and Applied AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {personalData.research.map((item) => (
            <article
              key={item.code}
              className="ed-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-meta text-xs font-semibold text-cyan-accent bg-[var(--cyan-soft)] w-8 h-8 rounded-xl flex items-center justify-center">
                      {item.code}
                    </span>
                    <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {item.domain}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--cyan-soft)] text-cyan-accent font-mono-meta text-[11px] font-semibold">
                    <i className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] status-dot inline-block" />
                    {item.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif-display text-2xl sm:text-[26px] text-[var(--ink)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono-meta text-[var(--ink-muted)] mt-1.5 flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5 text-cyan-accent shrink-0" />
                    {item.venue}
                  </p>
                </div>

                <p className="text-[14.5px] text-[var(--ink-2)] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <ul className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono-meta text-[11px] px-2.5 py-1 rounded-md bg-[var(--surface-soft)] text-[var(--ink-2)] border border-[var(--line)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Research Collaboration Strip */}
        <div className="mt-8 ed-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--surface-soft)]/70">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[var(--cyan-soft)] text-cyan-accent flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--ink)]">
                Open to Research Collaboration &amp; Lab Initiatives
              </p>
              <p className="text-xs text-[var(--ink-2)] mt-0.5">
                Completed the DIU CSE Research Fundamentals Bootcamp (HiRL) · July 2026
              </p>
            </div>
          </div>

          <a
            href="#contact"
            onClick={scrollToContact}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--cyan-deep)] text-white dark:text-[#061317] text-xs font-semibold hover:opacity-90 transition-opacity shrink-0 self-start sm:self-auto"
          >
            <span>Discuss Research</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
