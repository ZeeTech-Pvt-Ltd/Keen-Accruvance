import { MARKETS } from '../data/markets.js'

/* Repeat the trader-view markets so the marquee stays seamless on wide screens. */
const ITEMS = [...MARKETS, ...MARKETS]

function formatPrice(m) {
  return m.price.toLocaleString('en-US', {
    minimumFractionDigits: m.decimals,
    maximumFractionDigits: m.decimals,
  })
}

function Row({ hidden }) {
  return (
    <div className="flex w-max items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((m, i) => {
        const up = m.change >= 0
        return (
          <span key={`${m.t}-${i}`} className="flex items-center gap-2.5 px-7 font-mono text-[0.72rem]">
            {m.icon ? (
              <img src={m.icon} alt="" width={16} height={16} className="size-4 shrink-0" />
            ) : (
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-mint text-[0.5rem] font-bold text-pine">
                {m.t.charAt(0)}
              </span>
            )}
            <span className="font-semibold uppercase tracking-wider text-white">{m.t} / USD</span>
            <span className="tnum text-mint/70">{formatPrice(m)}</span>
            <span
              className={`tnum inline-flex items-center gap-1 font-semibold ${up ? 'text-mint' : 'text-coral'}`}
            >
              <span className="text-[0.6rem]" aria-hidden="true">
                {up ? '▲' : '▼'}
              </span>
              {up ? '+' : ''}
              {m.change.toFixed(2)}%
            </span>
            <span className="ml-7 h-1 w-1 rotate-45 bg-gold/70" aria-hidden="true" />
          </span>
        )
      })}
    </div>
  )
}

/** Seamless marquee of the trader-view markets. */
export default function Ticker() {
  return (
    <div className="relative border-b border-white/10 bg-ink">
      <div className="group relative flex items-center overflow-hidden py-3">
        <div className="flex w-max animate-ticker items-center group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  )
}
