import React, { useState } from 'react';
import { X, Printer, FileText, Mail, MapPin, Globe } from 'lucide-react';
import { personalData, skillStages, projectsData } from '../data/portfolioData';

export default function CVModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('official');

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const cvContent = `===================================================================
${personalData.name.toUpperCase()} (${personalData.nickName})
${personalData.headline}
Major: ${personalData.major}
Email: ${personalData.email} | Location: ${personalData.location}
GitHub: ${personalData.github}
LinkedIn: ${personalData.linkedin}
===================================================================

SUMMARY:
${personalData.shortBio}
${personalData.aboutMore}

LANGUAGES:
${personalData.languages.map((l) => `- ${l.name} (${l.proficiency})`).join('\n')}

SKILLS:
${skillStages
  .map((s) => `* ${s.title}: ${s.skills.map((x) => x.name).join(', ')}`)
  .join('\n')}

EXPERIENCE & LEADERSHIP:
${personalData.experience
  .map(
    (exp) =>
      `* ${exp.role} — ${exp.org} (${exp.date})\n` +
      exp.bullets.map((b) => `  - ${b}`).join('\n')
  )
  .join('\n\n')}

CERTIFICATIONS & WORKSHOPS:
${personalData.achievements
  .map((a) => `* ${a.title} — ${a.issuer} (${a.date}) [${a.credentialId}]`)
  .join('\n')}

EDUCATION:
${personalData.education
  .map((e) => `* ${e.degree} (${e.major}) — ${e.institution} [${e.period}]`)
  .join('\n')}

FEATURED PROJECTS:
${projectsData
  .map(
    (p) =>
      `* ${p.title} [${p.category}]\n  ${p.shortDescription}\n  Tech: ${p.technologies.join(', ')}\n  Live: ${p.liveUrl}\n  GitHub: ${p.githubUrl}`
  )
  .join('\n\n')}
`;

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Fatema_Akter_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071316]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal w-full max-w-4xl max-h-[92vh] bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[var(--line)] bg-[var(--surface-soft)]">
          <div>
            <h3 className="font-serif-display text-xl text-[var(--ink)]">Curriculum Vitae</h3>
            <p className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
              {personalData.name} · Full-Stack Web Developer
            </p>
          </div>

          <div className="flex items-center p-1 rounded-full bg-[var(--bg)] border border-[var(--line)] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('official')}
              className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                activeTab === 'official'
                  ? 'bg-[var(--cyan-deep)] text-white dark:text-[#061317]'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              Academic CV
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('summary')}
              className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                activeTab === 'summary'
                  ? 'bg-[var(--cyan-deep)] text-white dark:text-[#061317]'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              Portfolio Summary
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="w-8 h-8 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:text-cyan-accent flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[var(--bg)]">
          {activeTab === 'official' ? (
            <div className="max-w-3xl mx-auto bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-7 sm:p-10 space-y-6 text-[var(--ink)]">
              <div className="text-center pb-5 border-b border-[var(--line)] space-y-2">
                <h1 className="font-serif-display text-3xl sm:text-4xl">{personalData.name}</h1>
                <p className="text-sm font-medium text-cyan-accent">{personalData.headline}</p>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-[var(--ink-2)] pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-cyan-accent" />
                    {personalData.email}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-cyan-accent" />
                    github.com/fatema-akter92
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-accent" />
                    {personalData.location}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-mono-meta text-xs uppercase tracking-wider text-cyan-accent font-semibold">
                  Summary
                </h2>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                  {personalData.shortBio} {personalData.aboutMore}
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="font-mono-meta text-xs uppercase tracking-wider text-cyan-accent font-semibold">
                  Technical Skills
                </h2>
                <div className="space-y-1.5 text-sm text-[var(--ink-2)]">
                  {skillStages.slice(0, 5).map((stage) => (
                    <p key={stage.index}>
                      <strong className="text-[var(--ink)]">{stage.title}:</strong>{' '}
                      {stage.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-mono-meta text-xs uppercase tracking-wider text-cyan-accent font-semibold">
                  Experience &amp; Leadership
                </h2>
                {personalData.experience.slice(0, 3).map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between gap-2 text-sm">
                      <strong className="text-[var(--ink)]">
                        {exp.role} — {exp.org}
                      </strong>
                      <span className="font-mono-meta text-xs text-[var(--ink-muted)] shrink-0">
                        {exp.date}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 text-xs text-[var(--ink-2)] space-y-0.5">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h2 className="font-mono-meta text-xs uppercase tracking-wider text-cyan-accent font-semibold">
                  Education
                </h2>
                {personalData.education.map((edu) => (
                  <div key={edu.degree} className="flex justify-between gap-3 text-sm">
                    <div>
                      <strong className="text-[var(--ink)] block">{edu.degree}</strong>
                      <span className="text-xs text-[var(--ink-2)]">
                        {edu.major} · {edu.institution}
                      </span>
                    </div>
                    <span className="font-mono-meta text-xs text-cyan-accent shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--line)] space-y-2">
                <p className="font-mono-meta text-xs uppercase tracking-wider text-cyan-accent">
                  Profile Overview
                </p>
                <h3 className="font-serif-display text-2xl text-[var(--ink)]">
                  {personalData.name} ({personalData.nickName})
                </h3>
                <p className="text-sm text-[var(--ink-2)]">{personalData.headline}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillStages.map((stage) => (
                  <div
                    key={stage.index}
                    className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--line)]"
                  >
                    <h4 className="font-bold text-sm text-[var(--ink)] mb-2">{stage.title}</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {stage.skills.map((s) => (
                        <span
                          key={s.name}
                          className="font-mono-meta text-[11px] px-2 py-0.5 rounded-md bg-[var(--surface-soft)] text-[var(--ink-2)] border border-[var(--line)]"
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[var(--line)] bg-[var(--surface-soft)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[var(--ink-muted)] font-mono-meta">
            No photo included · ATS-friendly format
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--cyan)] cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-accent" />
              <span>Download .txt</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--cyan-deep)] text-white dark:text-[#061317] text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
