import React, { useState } from 'react';
import { skillStages, tickerItems } from '../data/portfolioData';

function StageIllustration({ index, badges }) {
  return (
    <div className="relative aspect-[4/3.6] w-full rounded-2xl border border-[var(--line)] bg-gradient-to-br from-[#eef7f8] via-[#f7fbfb] to-[#dff4f8] dark:from-[#0f2228] dark:via-[#112126] dark:to-[#13323b] overflow-hidden flex items-center justify-center p-5 sm:p-6">
      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(var(--line-strong) 1.1px, transparent 1.1px)',
          backgroundSize: '18px 18px'
        }}
      />

      {/* Soft ambient cyan glow */}
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[var(--cyan)]/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[var(--cyan)]/12 blur-2xl"
      />

      {/* Top-right live stage indicator */}
      <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--surface)]/90 border border-[var(--line)] font-mono-meta text-[10px] font-semibold text-cyan-accent shadow-xs">
        <i className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] status-dot inline-block" />
        STAGE {index}
      </span>

      {/* Custom Polished SVG Diagram per Stage */}
      <div className="relative z-10 w-full max-w-[290px]">
        <svg viewBox="0 0 280 200" className="w-full h-auto" aria-hidden="true">
          <defs>
            <filter id="softCardShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0e7490" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* 01: Frontend — Browser + Component Tree + Responsive Mobile */}
          {index === '01' && (
            <g filter="url(#softCardShadow)">
              {/* Desktop Browser */}
              <rect x="16" y="18" width="194" height="144" rx="14" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <path d="M16 32 C16 24 22 18 30 18 H196 C204 18 210 24 210 32 V44 H16 Z" fill="var(--surface-soft)" />
              <line x1="16" y1="44" x2="210" y2="44" stroke="var(--line-strong)" strokeWidth="1.3" />
              <circle cx="30" cy="31" r="3.5" fill="var(--line-strong)" />
              <circle cx="42" cy="31" r="3.5" fill="var(--line-strong)" />
              <circle cx="54" cy="31" r="3.5" fill="var(--cyan)" />
              <rect x="74" y="25" width="118" height="12" rx="6" fill="var(--bg)" stroke="var(--line)" strokeWidth="1" />

              {/* Left Sidebar Component */}
              <rect x="28" y="56" width="66" height="92" rx="10" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.5" />
              <rect x="38" y="68" width="46" height="8" rx="4" fill="var(--cyan-deep)" />
              <rect x="38" y="84" width="38" height="6" rx="3" fill="var(--cyan)" opacity="0.6" />
              <rect x="38" y="96" width="44" height="6" rx="3" fill="var(--cyan)" opacity="0.45" />
              <rect x="38" y="114" width="46" height="22" rx="6" fill="var(--surface)" stroke="var(--cyan)" strokeWidth="1" />

              {/* Right Cards */}
              <rect x="104" y="56" width="94" height="42" rx="10" fill="var(--bg)" stroke="var(--cyan-deep)" strokeWidth="1.4" />
              <circle cx="120" cy="77" r="9" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.4" />
              <line x1="136" y1="71" x2="184" y2="71" stroke="var(--cyan-deep)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="136" y1="82" x2="172" y2="82" stroke="var(--line-strong)" strokeWidth="2" strokeLinecap="round" />

              <rect x="104" y="106" width="94" height="42" rx="10" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.4" />
              <line x1="118" y1="121" x2="164" y2="121" stroke="var(--cyan-deep)" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="118" y1="133" x2="182" y2="133" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" />

              {/* Overlapping Mobile Responsive Card */}
              <rect x="192" y="72" width="72" height="106" rx="12" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <rect x="216" y="79" width="24" height="3.5" rx="2" fill="var(--line-strong)" />
              <rect x="202" y="90" width="52" height="32" rx="7" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.2" />
              <rect x="202" y="130" width="52" height="14" rx="5" fill="var(--bg)" stroke="var(--line)" strokeWidth="1" />
              <rect x="202" y="150" width="52" height="16" rx="6" fill="var(--cyan-deep)" />
            </g>
          )}

          {/* 02: Backend — 3-Tier Server Stack + Animated Signal + Lightning */}
          {index === '02' && (
            <g filter="url(#softCardShadow)">
              {/* Left Bus Rail */}
              <path d="M58 44 H32 V156 H58" fill="none" stroke="var(--cyan-deep)" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="32" y1="100" x2="58" y2="100" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
              <circle cx="32" cy="100" r="4.5" fill="var(--cyan)" />

              {/* Tier 1: API Gateway */}
              <rect x="58" y="24" width="194" height="42" rx="13" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <circle cx="80" cy="45" r="7" fill="var(--cyan-soft)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <line x1="98" y1="39" x2="188" y2="39" stroke="var(--cyan-deep)" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="98" y1="50" x2="152" y2="50" stroke="var(--line-strong)" strokeWidth="2" strokeLinecap="round" />
              <rect x="204" y="36" width="34" height="18" rx="6" fill="var(--surface-soft)" stroke="var(--line)" strokeWidth="1" />
              <text x="221" y="48" textAnchor="middle" fill="var(--cyan-deep)" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">API</text>

              {/* Tier 2: Active Django Core with Lightning */}
              <rect x="58" y="79" width="194" height="42" rx="13" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="2" />
              <circle cx="80" cy="100" r="7" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <line x1="98" y1="94" x2="178" y2="94" stroke="var(--cyan-deep)" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="98" y1="105" x2="148" y2="105" stroke="var(--cyan-deep)" opacity="0.6" strokeWidth="2" strokeLinecap="round" />
              <path d="M222 87 L213 101 H222 L218 113 L232 98 H222 Z" fill="var(--cyan)" stroke="var(--cyan-deep)" strokeWidth="1.2" />

              {/* Tier 3: Relational Database */}
              <rect x="58" y="134" width="194" height="42" rx="13" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <circle cx="80" cy="155" r="7" fill="var(--cyan-soft)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <line x1="98" y1="149" x2="188" y2="149" stroke="var(--cyan-deep)" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="98" y1="160" x2="156" y2="160" stroke="var(--line-strong)" strokeWidth="2" strokeLinecap="round" />
              <rect x="204" y="146" width="34" height="18" rx="6" fill="var(--surface-soft)" stroke="var(--line)" strokeWidth="1" />
              <text x="221" y="158" textAnchor="middle" fill="var(--cyan-deep)" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">SQL</text>
            </g>
          )}

          {/* 03: AI & ML — Neural Graph + Grad-CAM Output */}
          {index === '03' && (
            <g filter="url(#softCardShadow)">
              {/* Synapses */}
              <line x1="52" y1="54" x2="132" y2="42" stroke="var(--line-strong)" strokeWidth="1.6" />
              <line x1="52" y1="54" x2="132" y2="100" stroke="var(--cyan)" strokeWidth="2" className="net-flow" />
              <line x1="52" y1="146" x2="132" y2="100" stroke="var(--cyan)" strokeWidth="2" className="net-flow" />
              <line x1="52" y1="146" x2="132" y2="158" stroke="var(--line-strong)" strokeWidth="1.6" />
              <line x1="132" y1="42" x2="218" y2="100" stroke="var(--cyan)" strokeWidth="1.8" />
              <line x1="132" y1="100" x2="218" y2="100" stroke="var(--cyan-deep)" strokeWidth="2.2" className="net-flow" />
              <line x1="132" y1="158" x2="218" y2="100" stroke="var(--cyan)" strokeWidth="1.8" />

              {/* Input Nodes */}
              <circle cx="52" cy="54" r="18" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <text x="52" y="57" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">IMG</text>
              <circle cx="52" cy="146" r="18" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <text x="52" y="149" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">TXT</text>

              {/* Hidden Transformer / CNN Layer */}
              <circle cx="132" cy="42" r="15" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.8" />
              <circle cx="132" cy="100" r="18" fill="var(--cyan-soft)" stroke="var(--cyan-deep)" strokeWidth="2" />
              <text x="132" y="103" textAnchor="middle" fill="var(--cyan-deep)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">CNN</text>
              <circle cx="132" cy="158" r="15" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.8" />

              {/* Output XAI Card */}
              <rect x="192" y="68" width="68" height="64" rx="14" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="2" />
              <circle cx="226" cy="92" r="12" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.6" />
              <text x="226" y="95" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">XAI</text>
              <text x="226" y="120" textAnchor="middle" fill="var(--ink-2)" fontSize="8" fontFamily="Schibsted Grotesk, sans-serif">Grad-CAM</text>
            </g>
          )}

          {/* 04: Networking — Multi-Layer Router / Switch / Cloud Topology */}
          {index === '04' && (
            <g filter="url(#softCardShadow)">
              <line x1="60" y1="100" x2="140" y2="44" stroke="var(--line-strong)" strokeWidth="1.6" />
              <line x1="60" y1="100" x2="140" y2="156" stroke="var(--line-strong)" strokeWidth="1.6" />
              <line x1="140" y1="44" x2="220" y2="100" stroke="var(--line-strong)" strokeWidth="1.6" />
              <line x1="140" y1="156" x2="220" y2="100" stroke="var(--line-strong)" strokeWidth="1.6" />

              <line x1="60" y1="100" x2="140" y2="44" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
              <line x1="60" y1="100" x2="140" y2="156" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
              <line x1="140" y1="44" x2="220" y2="100" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />
              <line x1="140" y1="156" x2="220" y2="100" stroke="var(--cyan)" strokeWidth="2.2" className="net-flow" />

              <rect x="20" y="76" width="76" height="48" rx="12" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <text x="58" y="97" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">ROUTER</text>
              <text x="58" y="112" textAnchor="middle" fill="var(--ink-2)" fontSize="8" fontFamily="Schibsted Grotesk, sans-serif">Edge / NAT</text>

              <rect x="102" y="20" width="76" height="48" rx="12" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.8" />
              <text x="140" y="41" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">TCP/IP</text>
              <text x="140" y="56" textAnchor="middle" fill="var(--ink)" fontSize="8" fontFamily="Schibsted Grotesk, sans-serif">VLAN / OSI</text>

              <rect x="102" y="132" width="76" height="48" rx="12" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <text x="140" y="153" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">SECURITY</text>
              <text x="140" y="168" textAnchor="middle" fill="var(--ink-2)" fontSize="8" fontFamily="Schibsted Grotesk, sans-serif">ACL / FW</text>

              <rect x="184" y="76" width="76" height="48" rx="12" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <text x="222" y="97" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">SUBNET</text>
              <text x="222" y="112" textAnchor="middle" fill="var(--ink-2)" fontSize="8" fontFamily="Schibsted Grotesk, sans-serif">IPv4 / IPv6</text>
            </g>
          )}

          {/* 05: Cloud & Infra — Terminal + Azure Deployment Pipeline */}
          {index === '05' && (
            <g filter="url(#softCardShadow)">
              <rect x="26" y="24" width="228" height="152" rx="15" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <path d="M26 38 C26 30 32 24 40 24 H240 C248 24 254 30 254 38 V50 H26 Z" fill="var(--surface-soft)" />
              <line x1="26" y1="50" x2="254" y2="50" stroke="var(--line-strong)" strokeWidth="1.2" />
              <circle cx="42" cy="37" r="3.5" fill="var(--line-strong)" />
              <circle cx="54" cy="37" r="3.5" fill="var(--line-strong)" />
              <circle cx="66" cy="37" r="3.5" fill="var(--cyan)" />
              <text x="84" y="40" fill="var(--ink-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">bash ~ cloud-deploy</text>

              <text x="44" y="74" fill="var(--cyan-deep)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">$ git push origin main</text>
              <rect x="44" y="88" width="192" height="32" rx="9" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.4" />
              <text x="58" y="108" fill="var(--cyan-deep)" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">Azure · Vercel · Render</text>
              <rect x="44" y="130" width="144" height="28" rx="9" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.3" />
              <circle cx="60" cy="144" r="4" fill="var(--cyan)" />
              <text x="72" y="148" fill="var(--ink-2)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">build: 200 OK</text>
            </g>
          )}

          {/* 06: Languages & Campus Roles — Code Card + Lab Badges */}
          {index === '06' && (
            <g filter="url(#softCardShadow)">
              <rect x="28" y="26" width="224" height="148" rx="15" fill="var(--surface)" stroke="var(--cyan-deep)" strokeWidth="1.8" />
              <rect x="46" y="44" width="188" height="58" rx="11" fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth="1.4" />
              <text x="140" y="80" textAnchor="middle" fill="var(--cyan-deep)" fontSize="24" fontFamily="JetBrains Mono, monospace" fontWeight="700">&lt;/&gt;</text>

              <rect x="46" y="114" width="58" height="42" rx="9" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.3" />
              <text x="75" y="139" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">AR-VR</text>

              <rect x="111" y="114" width="58" height="42" rx="9" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.3" />
              <text x="140" y="139" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">WING</text>

              <rect x="176" y="114" width="58" height="42" rx="9" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.3" />
              <text x="205" y="139" textAnchor="middle" fill="var(--cyan-deep)" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">ACM</text>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom-Left Floating Tech Badges */}
      <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2 z-10">
        {badges.map((badge) => (
          <span
            key={badge}
            className="w-9 h-9 rounded-xl bg-[var(--surface)]/95 border border-[var(--line)] shadow-sm flex items-center justify-center font-mono-meta text-[10px] font-bold text-cyan-accent"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = skillStages[activeIndex];
  const progressPercent = ((activeIndex + 1) / skillStages.length) * 100;

  return (
    <section id="skills" className="py-20 lg:py-24 ed-divider bg-[var(--bg-alt)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Skills</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            What I do
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            My <em className="font-serif-italic text-cyan-accent font-normal">Skills</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-xl">
            From full-stack Django &amp; React interfaces and AI/ML models to Computer Networks and cloud deployment.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee Ticker with Emoji Marks */}
      <div className="ticker-wrap mb-10 py-2">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs sm:text-[13px] font-medium text-[var(--ink)] whitespace-nowrap shadow-[var(--shadow-sm)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Skills Stage Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ed-card rounded-3xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[var(--line)] bg-[var(--surface-soft)]">
            <div className="relative h-1 rounded-full bg-[var(--line)] mb-5 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-[var(--cyan)] rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Jump to skill stage"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
            >
              {skillStages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--surface)] border-[var(--cyan)] shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-[var(--surface)]/60 hover:border-[var(--line)]'
                    }`}
                  >
                    <span
                      className={`block font-mono-meta text-[11px] font-semibold ${
                        isActive ? 'text-cyan-accent' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span
                      className={`block text-[13px] mt-0.5 truncate ${
                        isActive ? 'font-bold text-[var(--ink)]' : 'font-medium text-[var(--ink-2)]'
                      }`}
                    >
                      {stage.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual Illustration Card */}
            <div className="lg:col-span-5">
              <StageIllustration index={current.index} badges={current.badges} />
            </div>

            {/* Right Skills & Tools Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-cyan-accent font-semibold">
                  STAGE {current.index} / 0{skillStages.length}
                </span>
                <h3 className="font-serif-display text-3xl sm:text-4xl text-[var(--ink)] mt-1">
                  {current.title}
                </h3>
                <p className="text-sm text-[var(--ink-2)] mt-1.5 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              {/* SKILLS List */}
              <div className="space-y-2.5">
                <span className="inline-block font-mono-meta text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md bg-[var(--cyan-soft)] text-cyan-accent font-semibold">
                  SKILLS
                </span>
                <ul className="space-y-2">
                  {current.skills.map((skill) => (
                    <li key={skill.name} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="w-2 h-2 rotate-45 bg-[var(--cyan)] mt-2 shrink-0" />
                      <div>
                        <strong className="text-[var(--ink)] font-semibold">{skill.name}:</strong>{' '}
                        <span className="text-[var(--ink-2)]">{skill.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* TOOLS Chips */}
              <div className="space-y-2.5 pt-2 border-t border-[var(--line)]">
                <span className="inline-block font-mono-meta text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md bg-[var(--cyan-soft)] text-cyan-accent font-semibold">
                  TOOLS
                </span>
                <div className="flex flex-wrap gap-2">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--bg)] border border-[var(--line)] text-xs font-medium text-[var(--ink)] hover:border-[var(--cyan)] transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + skillStages.length) % skillStages.length)
                  }
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono-meta border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--cyan)] hover:text-cyan-accent transition-colors cursor-pointer"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % skillStages.length)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono-meta border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--cyan)] hover:text-cyan-accent transition-colors cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
