import { Check } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { FEATURES } from '../data/features.js'

export default function Features() {
  return (
    <section id="features" className="relative mt-16 scroll-mt-24 sm:mt-20 lg:mt-36">
      <div className="wrap">
        <SectionHeading eyebrow="Features" title="Built To Support Confident Decisions" />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal
              key={f.id}
              delay={i * 110}
              className={f.featured ? 'lg:col-span-2' : ''}
            >
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 lg:p-9 ${
                  f.featured
                    ? 'bg-gradient-to-br from-forest via-forest to-pine-deep text-white shadow-[0_30px_70px_-30px_rgba(5,60,47,0.75)] ring-1 ring-white/10 hover:shadow-[0_40px_80px_-30px_rgba(5,60,47,0.85)]'
                    : 'border border-ink/[0.05] bg-paper shadow-card hover:shadow-card-hover'
                }`}
              >
                {/* décor */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {f.featured && <div className="absolute inset-0 bg-grid-dark opacity-40" />}
                  <span
                    className={`absolute right-6 top-6 font-display text-[6rem] font-bold leading-none ${
                      f.featured ? 'text-white/[0.07]' : 'text-ink/[0.045]'
                    } transition-transform duration-500 group-hover:-translate-y-1`}
                  >
                    {f.id}
                  </span>
                  <span
                    className={`absolute -bottom-16 right-0 size-44 rounded-full blur-2xl ${
                      f.featured ? 'bg-white/10' : i === 1 ? 'bg-mint/70' : 'bg-peach/80'
                    }`}
                  />
                </div>

                <div className="relative">
                  <span
                    className={`grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                      f.featured
                        ? 'bg-white/15 text-white ring-1 ring-inset ring-white/20'
                        : i === 1
                          ? 'bg-mint text-pine'
                          : 'bg-peach text-coral-hover'
                    }`}
                  >
                    <f.icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </span>

                  <h3
                    className={`mt-6 font-sans text-lg font-semibold sm:text-xl ${
                      f.featured ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {f.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-[0.95rem] ${
                      f.featured ? 'text-mint/85' : 'text-ink-muted'
                    }`}
                  >
                    {f.body}
                  </p>

                  {f.bullets.length > 0 && (
                    <ul className="mt-6 space-y-2.5">
                      {f.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-[0.9rem]">
                          <span
                            className={`mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full ${
                              f.featured ? 'bg-gold/25 text-gold' : 'bg-forest/10 text-forest'
                            }`}
                          >
                            <Check size={11} strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span className={f.featured ? 'text-mint/90' : 'text-ink-muted'}>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
