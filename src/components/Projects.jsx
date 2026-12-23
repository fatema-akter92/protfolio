import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, X } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';

const filterCategories = ['All', 'Pinned', 'Full Stack', 'AI & Python'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewProject, setPreviewProject] = useState(null);

  const filteredProjects = projectsData.filter((p) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Pinned') return p.pinned;
    return p.category === selectedCategory;
  });

  return (
    <section id="projects" className="py-20 lg:py-24 ed-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="sec-head mb-6">
          <div className="sec-ghost" aria-hidden="true">Projects</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            What I&apos;ve built
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            My <em className="font-serif-italic text-cyan-accent font-normal">Projects</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-xl">
            Full-stack &amp; applied AI builds from my GitHub — spanning healthcare, civic climate resilience, e-commerce, and intelligent systems.
          </p>
        </div>

        {/* Project Bar: Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                      : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--cyan)] hover:text-cyan-accent'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
            Showing {String(filteredProjects.length).padStart(2, '0')} builds
          </span>
        </div>

        {/* Stacked Vertical Grid (no horizontal slider) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="ed-card rounded-3xl overflow-hidden flex flex-col group"
            >
              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => setPreviewProject(project)}
                className="relative h-48 w-full overflow-hidden bg-[var(--surface-soft)] border-b border-[var(--line)] text-left cursor-pointer"
                aria-label={`Inspect ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 font-mono-meta text-[11px] px-2.5 py-1 rounded-full bg-[var(--surface)]/95 text-[var(--ink)] border border-[var(--line)] shadow-sm">
                  <i className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] inline-block" />
                  {project.chip}
                </span>
              </button>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-xs font-semibold text-cyan-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        className="w-8 h-8 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent hover:border-[var(--cyan)] flex items-center justify-center transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} live site`}
                        className="w-8 h-8 rounded-lg bg-[var(--cyan-soft)] text-cyan-accent hover:bg-[var(--cyan-deep)] hover:text-white flex items-center justify-center transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-[17px] font-bold text-[var(--ink)] leading-snug group-hover:text-cyan-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[13.5px] text-[var(--ink-2)] leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-meta text-[11px] px-2 py-0.5 rounded-md bg-[var(--surface-soft)] text-[var(--ink-2)] border border-[var(--line)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Clear Live Demo + GitHub Buttons */}
                  <div className="pt-3 border-t border-[var(--line)] grid grid-cols-2 gap-2.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[var(--cyan-deep)] text-white dark:text-[#061317] text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[var(--surface-soft)] text-[var(--ink)] border border-[var(--line-strong)] text-xs font-semibold hover:border-[var(--cyan)] hover:text-cyan-accent transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="https://github.com/fatema-akter92?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--cyan)] hover:text-cyan-accent transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Explore all repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Quick Detail Modal */}
      {previewProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071316]/65 backdrop-blur-sm"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="animate-modal w-full max-w-2xl rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full overflow-hidden border-b border-[var(--line)]">
              <img
                src={previewProject.image}
                alt={previewProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--surface)]/95 border border-[var(--line)] text-[var(--ink)] flex items-center justify-center cursor-pointer hover:text-cyan-accent"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <span className="font-mono-meta text-xs px-2.5 py-1 rounded-md bg-[var(--cyan-soft)] text-cyan-accent font-medium">
                {previewProject.chip}
              </span>
              <h3 className="font-serif-display text-3xl text-[var(--ink)]">
                {previewProject.title}
              </h3>
              <p className="text-[15px] text-[var(--ink-2)] leading-relaxed">
                {previewProject.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {previewProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="font-mono-meta text-xs px-2.5 py-1 rounded-md bg-[var(--surface-soft)] text-[var(--ink-2)] border border-[var(--line)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-4 border-t border-[var(--line)] flex flex-wrap gap-3">
                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--cyan-deep)] text-white dark:text-[#061317] text-sm font-semibold hover:opacity-90"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={previewProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface-soft)] text-[var(--ink)] border border-[var(--line-strong)] text-sm font-semibold hover:border-[var(--cyan)]"
                >
                  <GithubIcon className="w-4 h-4" />
                  Source on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
