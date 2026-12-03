'use client'

import { useEffect } from 'react'

const SELECTOR = '.reveal, .reveal-group > *'
const STAGGER = 120 // ms between items that come into view together
const MAX_DELAY = 600 // ms, so long lists don't keep the last items waiting

/**
 * Plays the scroll reveals (styles in globals.css): each `.reveal` element, and each child of a `.reveal-group`,
 * fades up once it is well inside the viewport. Watches the DOM so content from later navigations or filters
 * is picked up too. Does nothing with reduced motion, leaving everything visible.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const seen = new WeakSet<Element>()
    let nextAt = 0 // when the next revealed item may start

    const io = new IntersectionObserver(
      (entries) => {
        // everything entering together plays in reading order: top to bottom, then left to right
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        // one running queue, so a row arriving a moment later still waits for the row above
        const now = performance.now()
        entering.forEach((entry) => {
          const el = entry.target as HTMLElement
          const start = Math.max(now, Math.min(nextAt, now + MAX_DELAY))
          nextAt = start + STAGGER
          el.style.setProperty('--reveal-delay', `${Math.round(start - now)}ms`)
          el.setAttribute('data-revealed', '')
          io.unobserve(el)
        })
      },
      // starts once the element is clearly on screen, not while it is still at the bottom edge
      { rootMargin: '0px 0px -15% 0px', threshold: 0.1 },
    )

    const scan = () => {
      for (const el of document.querySelectorAll<HTMLElement>(SELECTOR)) {
        if (seen.has(el)) continue
        seen.add(el)
        const r = el.getBoundingClientRect()
        // already in view (on load or right after a navigation): show it as is
        if (r.top < window.innerHeight * 0.85 && r.bottom > 0) {
          el.setAttribute('data-revealed', '')
          continue
        }
        io.observe(el)
      }
    }

    scan()
    root.setAttribute('data-reveal-ready', '')

    let frame = 0
    const mo = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), scan()))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      cancelAnimationFrame(frame)
      root.removeAttribute('data-reveal-ready')
    }
  }, [])

  return null
}
