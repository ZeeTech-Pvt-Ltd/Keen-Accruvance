import { Sprout, Clock3, TrendingUp } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const AUDIENCES = [
  {
    icon: Sprout,
    title: 'Beginners',
    body: "Skip the confusion. Clear explanations help you understand what you're looking at.",
    tint: 'bg-mint text-pine',
  },
  {
    icon: Clock3,
    title: 'Busy Professionals',
    body: 'Short on time? Review insights in minutes instead of hours.',
    tint: 'bg-gold/15 text-gold-deep',
  },
  {
    icon: TrendingUp,
    title: 'Active Traders',
    body: 'Add an extra layer of analysis to your existing strategy and widen your market coverage.',
    tint: 'bg-forest/10 text-forest',
  },
]

export default function WhyKeen() {
  return (
    <section id="why-invest" className="relative mt-16 scroll-mt-24 sm:mt-20 lg:mt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10rem] top-16 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(232,244,239,0.9),transparent)] blur-2xl" />
      </div>

      <div className="wrap">
        <SectionHeading eyebrow="Who It's For" title="Whether You're Starting Out Or Scaling Up" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 90}>
              <article className="group h-full rounded-2xl border border-ink/[0.05] bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-forest/15 hover:shadow-card sm:p-7">
                <span
                  className={`grid size-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${r.tint}`}
                >
                  <r.icon size={20} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-sans text-[1.05rem] font-semibold text-ink">{r.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-muted">{r.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
