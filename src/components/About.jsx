import { Bot, Eye, ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="relative mt-16 scroll-mt-24 sm:mt-20 lg:mt-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* The problem */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="The Problem"
            title="Great Opportunities Don't Wait For Your Schedule"
            lead="Prices shift while you sleep, work or travel. Following even one market closely takes hours, and doing it across several is nearly impossible. The result is missed moves, rushed decisions and trades driven by stress instead of strategy."
          />
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl leading-relaxed text-ink-muted">
              Keen Accruvance was built to fix that. Our AI trading platform handles the heavy
              lifting of watching and analysing, so you can focus on the part that matters:
              deciding.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 inline-flex items-center gap-4 rounded-2xl border border-forest/10 bg-paper px-5 py-4 shadow-sm">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-forest to-pine text-white shadow-[0_8px_18px_-8px_rgba(8,122,91,0.9)]">
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path
                    d="M4 16.5 9.5 11l3.5 3 7-8.5"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="20" cy="5.5" r="1.6" fill="#EFB85C" />
                </svg>
              </span>
              <p className="text-sm leading-snug text-ink-muted">
                <span className="font-semibold text-ink">One platform, one focus:</span>{' '}
                giving traders technology they can actually trust.
              </p>
            </div>
          </Reveal>
          <Reveal delay={280} className="mt-9">
            <a
              href="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-pine"
            >
              Read our full story
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </Reveal>
        </div>

        {/* What we do */}
        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-3xl border border-ink/[0.05] bg-paper p-7 shadow-card sm:p-9">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest">
                <Bot size={21} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow text-gold-deep">What We Do</p>
                <h3 className="mt-3 font-sans text-lg font-semibold sm:text-xl leading-snug text-ink">
                  Your Always-On Market Analyst
                </h3>
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-ink-muted">
              Think of Keen Accruvance as an analyst that never gets tired. It continuously studies
              price movements, trends and trading volume across multiple markets. When it detects
              a setup that matches its models, it sends you an insight explaining what it found
              and why it matters.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              You review it. You accept it, adjust it or ignore it. The AI informs; you decide.
            </p>

            <div className="mt-6 rounded-2xl border border-forest/10 bg-cream px-4 py-3.5">
              <p className="flex items-center gap-2 text-[0.82rem] font-semibold text-ink">
                <Eye size={15} className="text-forest" aria-hidden="true" />
                Insight detected
              </p>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-muted">
                A setup matched the models. You get the reason, then you decide what to do next.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
