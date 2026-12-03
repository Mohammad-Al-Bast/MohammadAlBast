'use client'

import { useEffect, useRef, useState } from 'react'

const DURATION = 1200 // ms

/**
 * Counts a stat like "100k+" up from 0 the first time it scrolls into view.
 * The server renders the final value, so crawlers, no-JS visitors and reduced motion see it as is;
 * a stat already on screen at load is not animated. Screen readers always get the final value.
 */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? Number(match[2]) : 0
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return // already visible: leave it

    setShown(0)
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION)
          const eased = 1 - Math.pow(1 - t, 3)
          setShown(t < 1 ? Math.round(target * eased) : null)
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
    // the value is static copy from data.ts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  if (!match || shown === null) return <span ref={ref}>{value}</span>
  return (
    // the hidden final value holds the width, so the count doesn't shift the layout
    <span ref={ref} className="relative inline-block">
      <span className="invisible">{value}</span>
      <span aria-hidden className="absolute inset-0">
        {match[1]}
        {shown}
        {match[3]}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
