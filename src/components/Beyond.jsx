import React from 'react';
import { Compass, Sparkles, Telescope, Orbit, Rocket } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const creativeInterests = [
  {
    code: 'Cosmos · Astronaut',
    icon: Rocket,
    title: 'Astronauts & Human Spaceflight',
    image: '/interests/astronaut.jpg',
    caption: 'NASA STS-116 · ISS Spacewalk over Earth (Wikimedia Commons)',
    description:
      'I am deeply fascinated by astronauts stepping beyond Earth’s atmosphere to explore the unknown. Human spaceflight shows how engineering, courage, and precision come together in extreme environments. Watching historic spacewalks inspires me to think bigger when solving complex technical challenges.'
  },
  {
    code: 'Deep Space · Galaxy',
    icon: Orbit,
    title: 'Spiral Galaxies & Cosmic Scale',
    image: '/interests/galaxy.jpg',
    caption: 'Whirlpool Galaxy (M51) · Hubble Space Telescope (Wikimedia Commons)',
    description:
      'Billions of stars swirling inside grand-design spiral galaxies like Messier 51 remind me how vast and structured the universe truly is. Studying deep-space nebulae and galactic formations sparks my curiosity about physics, light, and cosmic evolution. It is a constant source of wonder outside daily coding.'
  },
  {
    code: 'Observatory · Telescope',
    icon: Telescope,
    title: 'Telescopes & Stargazing',
    image: '/interests/telescope.jpg',
    caption: 'Milky Way over VLT · ESO Paranal Observatory (Wikimedia Commons)',
    description:
      'Observing planets, star clusters, and the Milky Way through ground and orbital telescopes brings quiet clarity after long engineering sessions. Space observatories turn distant faint light into sharp scientific discovery. Stargazing keeps my curiosity alive and grounded in lifelong learning.'
  }
];

export default function Beyond() {
  return (
    <section id="beyond" className="py-20 lg:py-24 ed-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Life</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            Off the clock
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            Beyond the <em className="font-serif-italic text-cyan-accent font-normal">Code</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-xl">
            The things I enjoy building, reading, and exploring outside coursework.
          </p>
        </div>

        <div className="space-y-10">
          {/* Things I Love */}
          <div>
            <h3 className="font-serif-display text-2xl text-[var(--ink)] mb-4">
              Things I <em className="font-serif-italic text-cyan-accent font-normal">love</em>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {personalData.beyond.cards.map((card) => (
                <article key={card.code} className="ed-card rounded-3xl p-6 space-y-2.5">
                  <span className="font-mono-meta text-xs font-semibold text-cyan-accent bg-[var(--cyan-soft)] px-2.5 py-1 rounded-lg inline-block">
                    {card.code}
                  </span>
                  <h4 className="text-base font-bold text-[var(--ink)]">{card.title}</h4>
                  <p className="text-[13.5px] text-[var(--ink-2)] leading-relaxed">{card.desc}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Currently Exploring + Languages */}
          <div className="ed-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-accent" />
                <h3 className="font-serif-display text-xl text-[var(--ink)]">
                  Currently Exploring
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {personalData.beyond.exploring.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-[13.5px] text-[var(--ink-2)]"
                  >
                    <span className="font-mono-meta text-xs text-cyan-accent font-semibold mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[var(--line)] lg:pl-6 space-y-2.5">
              <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)] block">
                Languages Spoken
              </span>
              <div className="flex flex-wrap gap-2">
                {personalData.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--cyan-soft)] text-cyan-accent"
                  >
                    {lang.name} · {lang.proficiency}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Special Creative Interests: 3 Real Wikimedia/NASA Space Cards */}
          <div className="pt-4">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent inline-flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Fascinations
              </span>
              <h3 className="font-serif-display text-3xl sm:text-4xl text-[var(--ink)]">
                Special Creative <em className="font-serif-italic text-cyan-accent font-normal">Interests</em>
              </h3>
              <p className="text-sm text-[var(--ink-2)] mt-1.5">
                Astronauts, spiral galaxies, and telescope observatories — real wonders of the universe that keep me inspired.
              </p>
            </div>

            {/* Top Row: 2 Cards | Bottom Row: 3rd Card Centered */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {creativeInterests.slice(0, 2).map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="ed-card rounded-3xl overflow-hidden flex flex-col group">
                      <div className="relative h-48 bg-[#070b14] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.caption}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-transparent to-[#050811]/30"
                        />
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0d1829]/85 border border-cyan-400/35 font-mono-meta text-[10px] uppercase tracking-wider text-cyan-300">
                          <Icon className="w-3 h-3 text-cyan-300" />
                          {item.code}
                        </span>
                        <span className="absolute bottom-2.5 left-3.5 right-3.5 font-mono-meta text-[10px] text-slate-300/90 truncate">
                          {item.caption}
                        </span>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <h4 className="font-serif-display text-2xl text-[var(--ink)] group-hover:text-cyan-accent transition-colors leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-[13.5px] text-[var(--ink-2)] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {creativeInterests[2] && (() => {
                const item = creativeInterests[2];
                const Icon = item.icon;
                return (
                  <div className="flex justify-center">
                    <article className="ed-card rounded-3xl overflow-hidden flex flex-col group w-full md:w-[calc(50%-0.75rem)]">
                      <div className="relative h-48 bg-[#070b14] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.caption}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-transparent to-[#050811]/30"
                        />
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0d1829]/85 border border-cyan-400/35 font-mono-meta text-[10px] uppercase tracking-wider text-cyan-300">
                          <Icon className="w-3 h-3 text-cyan-300" />
                          {item.code}
                        </span>
                        <span className="absolute bottom-2.5 left-3.5 right-3.5 font-mono-meta text-[10px] text-slate-300/90 truncate">
                          {item.caption}
                        </span>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <h4 className="font-serif-display text-2xl text-[var(--ink)] group-hover:text-cyan-accent transition-colors leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-[13.5px] text-[var(--ink-2)] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
