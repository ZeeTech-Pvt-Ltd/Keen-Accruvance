import { Bitcoin, Globe2, TrendingUp, Sprout } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const MARKETS = [
  {
    icon: Bitcoin,
    title: 'Crypto',
    body: 'Follow leading digital assets with insights built for fast, volatile price action.',
    tint: 'bg-forest/10 text-forest',
  },
  {
    icon: Globe2,
    title: 'Forex',
    body: 'Track major currency pairs and see how global events shift exchange rates.',
    tint: 'bg-mint text-pine',
  },
  {
    icon: TrendingUp,
    title: 'Stocks',
    body: 'Monitor well-known companies and catch changes in momentum and volume.',
    tint: 'bg-gold/15 text-gold-deep',
  },
  {
    icon: Sprout,
    title: 'Commodities',
    body: 'Watch metals, energy and other essentials that react to world developments.',
    tint: 'bg-peach text-coral-hover',
  },
]

export default function Markets() {
  return (
    <section id="markets" className="relative mt-16 scroll-mt-24 sm:mt-20 lg:mt-36">
      <div className="wrap">
        <SectionHeading eyebrow="Markets" title="Trade Across Four Major Markets" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MARKETS.map((m, i) => (
            <Reveal key={m.title} delay={(i % 4) * 80}>
              <article className="group h-full rounded-2xl border border-ink/[0.05] bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-forest/15 hover:shadow-card sm:p-7">
                <span
                  className={`grid size-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${m.tint}`}
                >
                  <m.icon size={20} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-sans text-[1.05rem] font-semibold text-ink">{m.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-muted">{m.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
