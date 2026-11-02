import { Globe2, Activity, MonitorSmartphone, SlidersHorizontal } from 'lucide-react'
import Reveal from './Reveal.jsx'

const HIGHLIGHTS = [
  {
    icon: Globe2,
    title: '4 Markets, 1 Dashboard',
    body: 'Crypto, forex, stocks and commodities.',
  },
  {
    icon: Activity,
    title: 'Insights, Not Noise',
    body: 'Signals with a plain-language reason.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Runs In Your Browser',
    body: 'Nothing to install.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Your Rules',
    body: 'You set the limits, always.',
  },
]

export default function Stats() {
  return (
    <section aria-label="Platform highlights" className="relative mt-14 sm:mt-20 lg:mt-28">
      <div className="wrap">
        <Reveal>
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-ink/[0.06] bg-paper shadow-card lg:grid-cols-4">
            {HIGHLIGHTS.map((h, i) => (
              <div
                key={h.title}
                className={`group relative flex flex-col px-6 py-8 sm:px-8 sm:py-10 ${
                  i % 2 === 1 ? 'border-l border-ink/[0.05]' : ''
                } ${i >= 2 ? 'border-t border-ink/[0.05] lg:border-t-0' : ''} ${
                  i === 2 ? 'lg:border-l' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-forest/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="grid size-11 place-items-center rounded-xl bg-forest/10 text-forest transition-transform duration-300 group-hover:scale-105">
                  <h.icon size={20} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <dt className="mt-5 font-sans text-[1.05rem] font-semibold leading-snug text-ink">
                  {h.title}
                </dt>
                <dd className="mt-1.5 text-[0.86rem] leading-relaxed text-ink-muted">{h.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
