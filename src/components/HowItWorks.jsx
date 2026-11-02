import SectionHeading from './SectionHeading.jsx'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'
import { STEPS } from '../data/steps.js'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative mt-28 scroll-mt-24 lg:mt-36">
      <div className="wrap">
        <SectionHeading
          eyebrow="How It Works"
          title="From Sign-Up To First Insight In 4 Steps"
          lead="No jargon, no paperwork, no steep learning curve. Get a working setup in the time it takes to make a coffee."
          titleClassName="font-sans font-bold tracking-[-0.03em]"
        />

        <div className="relative mt-16">
          {/* horizontal rail for desktop */}
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-forest/10 via-forest/30 to-forest/10 lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative pl-16 lg:pl-0">
                {/* vertical connector between steps on mobile */}
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-10 left-6 top-14 w-px bg-forest/15 lg:hidden"
                  />
                )}

                <span className="absolute left-0 top-0 z-10 grid size-12 place-items-center rounded-full border border-forest/15 bg-paper shadow-sm lg:relative lg:mx-auto">
                  <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-forest-soft to-pine text-white shadow-[0_8px_18px_-8px_rgba(8,122,91,0.9)]">
                    <s.icon size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-gold font-mono text-[0.58rem] font-bold text-pine ring-2 ring-cream">
                    {s.n}
                  </span>
                </span>

                <Reveal delay={i * 110} className="lg:text-center">
                  <div className="lg:mt-6">
                    <h3 className="font-display text-xl font-semibold text-ink">{s.title}</h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-muted lg:mx-auto lg:max-w-[15rem]">
                      {s.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={120} className="mt-14">
          <div className="flex flex-col items-center text-center">
            <Button href="/signup" size="lg" arrow>
              Create My Account
            </Button>
            <p className="mt-4 text-[0.85rem] text-ink-muted">
              Starts with a demo - no card, no funding required to explore.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
