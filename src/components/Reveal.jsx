'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Reveals its children with a soft fade/slide-up once scrolled into view.
 * Content is visible by default so it still renders without JavaScript and
 * paints immediately. Only elements that start below the fold are hidden
 * after mount and animated in when they intersect the viewport.
 * Disabled automatically under prefers-reduced-motion (see index.css).
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [phase, setPhase] = useState('idle') /* idle | pending | shown */

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPhase('shown')
      return
    }

    const rect = el.getBoundingClientRect()
    const inViewport = rect.top < window.innerHeight * 0.95 && rect.bottom > 0
    if (inViewport) {
      setPhase('shown')
      return
    }

    setPhase('pending')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('shown')
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -7% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${phase === 'pending' ? 'reveal-pending' : ''} ${
        phase === 'shown' ? 'is-inview' : ''
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
