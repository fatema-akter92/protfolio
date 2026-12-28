import React, { useState, useEffect, useCallback } from 'react';
import { Trophy, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Achievements() {
  const hackathons = personalData.hackathons || [];
  const moments = personalData.hackathonMoments || [];
  const certs = personalData.achievements.filter((item) => item.image);

  // Combine hackathons, event moments, and certs for unified lightbox navigation
  const allGalleryItems = [
    ...hackathons.map((h) => ({
      title: h.title,
      subtitle: `${h.team} · ${h.org}`,
      image: h.image
    })),
    ...moments.map((m) => ({
      title: m.title,
      subtitle: m.subtitle,
      image: m.image
    })),
    ...certs.map((c) => ({
      title: c.title,
      subtitle: `${c.issuer} · ${c.credentialId} · ${c.date}`,
      image: c.image
    }))
  ];

  const [lightboxIdx, setLightboxIdx] = useState(null);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + allGalleryItems.length) % allGalleryItems.length
    );
  }, [allGalleryItems.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % allGalleryItems.length
    );
  }, [allGalleryItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIdx !== null ? allGalleryItems[lightboxIdx] : null;

  return (
    <section id="achievements" className="py-20 lg:py-24 ed-divider bg-[var(--bg-alt)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Awards</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            Milestones &amp; credentials
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            <em className="font-serif-italic text-cyan-accent font-normal">Achievements</em> &amp; Certifications
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-2xl">
            National &amp; international hackathon placements alongside verified technical certifications.
            Click any card to inspect the full image.
          </p>
        </div>

        {/* Hackathons & Competition Highlights */}
        {hackathons.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-5">
              <Trophy className="w-4 h-4 text-cyan-accent" />
              <h3 className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--ink)] font-semibold">
                Hackathons &amp; Competitions
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {hackathons.map((item, idx) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group ed-card rounded-3xl overflow-hidden text-left grid grid-cols-1 sm:grid-cols-12 cursor-pointer"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:h-full bg-[var(--surface-soft)] overflow-hidden border-b sm:border-b-0 sm:border-r border-[var(--line)] flex items-center justify-center p-2.5">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-meta text-[11px] text-cyan-accent font-semibold">
                          {item.team}
                        </span>
                        <span className="font-mono-meta text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--cyan-deep)] text-white dark:text-[#061317]">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="font-serif-display text-xl sm:text-[22px] text-[var(--ink)] leading-snug group-hover:text-cyan-accent transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                        {item.project}
                      </p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono-meta text-[11px] text-cyan-accent underline underline-offset-2 hover:opacity-80"
                        >
                          Project: {item.link}
                        </a>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--line)]">
                      <span className="font-mono-meta text-[11px] text-[var(--ink-muted)] truncate">
                        {item.org}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] text-cyan-accent font-semibold shrink-0">
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Event Moments Strip */}
            {moments.length > 0 && (
              <div className="mt-6">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  Event Moments · International AI Builders Congress 2026
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {moments.map((m, idx) => (
                    <button
                      key={m.title}
                      type="button"
                      onClick={() => setLightboxIdx(hackathons.length + idx)}
                      className="group ed-card rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-soft)]">
                        <img
                          src={m.image}
                          alt={m.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#071316]/0 group-hover:bg-[#071316]/35 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface)] text-[var(--ink)] text-[11px] font-semibold shadow-sm">
                            <Eye className="w-3 h-3 text-cyan-accent" />
                            View
                          </span>
                        </div>
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-bold text-[var(--ink)] truncate group-hover:text-cyan-accent transition-colors">
                          {m.title}
                        </p>
                        <p className="font-mono-meta text-[10px] text-[var(--ink-muted)] truncate mt-0.5">
                          {m.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Visual Certificate Gallery */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--ink)] font-semibold">
              Verified Certifications &amp; Bootcamps
            </h3>
            <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
              {String(certs.length).padStart(2, '0')} Certificates
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certs.map((item, idx) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLightboxIdx(hackathons.length + moments.length + idx)}
                className="group ed-card rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--surface-soft)] border-b border-[var(--line)]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#071316]/0 group-hover:bg-[#071316]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface)] text-[var(--ink)] text-xs font-semibold shadow-md">
                      <Eye className="w-3.5 h-3.5 text-cyan-accent" />
                      Preview
                    </span>
                  </div>
                  <span className="absolute top-2.5 left-2.5 font-mono-meta text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface)]/92 text-cyan-accent border border-[var(--line)] shadow-xs">
                    {item.category}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink)] leading-snug group-hover:text-cyan-accent transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-cyan-accent mt-1">{item.issuer}</p>
                    {item.details && (
                      <p className="text-xs text-[var(--ink-2)] mt-2 leading-relaxed line-clamp-3">
                        {item.details}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--line)]">
                    <span className="font-mono-meta text-[10px] px-2 py-0.5 rounded-md bg-[var(--cyan-soft)] text-cyan-accent font-medium truncate">
                      {item.credentialId}
                    </span>
                    <span className="font-mono-meta text-[11px] text-[var(--ink-muted)] shrink-0">
                      {item.date}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Unified Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071316]/80 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--line)] bg-[var(--surface-soft)]">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--ink)] truncate">{activeItem.title}</p>
                <p className="font-mono-meta text-[11px] text-[var(--ink-muted)] truncate">
                  {activeItem.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono-meta text-xs text-[var(--ink-muted)] px-2">
                  {lightboxIdx + 1} / {allGalleryItems.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative bg-[var(--bg)] p-3 sm:p-6 flex items-center justify-center max-h-[76vh]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[68vh] w-auto object-contain rounded-xl border border-[var(--line)] shadow-sm"
              />

              {allGalleryItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous item"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--surface)]/95 border border-[var(--line)] text-[var(--ink)] hover:text-cyan-accent shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next item"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--surface)]/95 border border-[var(--line)] text-[var(--ink)] hover:text-cyan-accent shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
