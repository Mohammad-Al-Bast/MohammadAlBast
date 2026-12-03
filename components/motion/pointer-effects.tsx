'use client'

import { useEffect } from 'react'

const MAGNET_PULL = 0.25 // share of the pointer's distance from the button's centre
const MAGNET_MAX = 6 // px

/**
 * One pointer listener for the whole site (mouse and trackpad only):
 * - `[data-spotlight]` cards get --mx / --my, the pointer position the mint glow in globals.css follows
 * - `[data-magnetic]` buttons get --tx / --ty, a small pull toward the pointer (skipped with reduced motion)
 */
export function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    let last: PointerEvent | null = null
    let magnet: HTMLElement | null = null

    const release = () => {
      magnet?.style.removeProperty('--tx')
      magnet?.style.removeProperty('--ty')
      magnet = null
    }

    const update = () => {
      frame = 0
      const e = last
      if (!e || !(e.target instanceof Element)) return

      const card = e.target.closest<HTMLElement>('[data-spotlight]')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }

      const button = reduceMotion.matches ? null : e.target.closest<HTMLElement>('[data-magnetic]')
      if (button !== magnet) release()
      if (button) {
        magnet = button
        const r = button.getBoundingClientRect()
        const clamp = (v: number) => Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, v * MAGNET_PULL))
        button.style.setProperty('--tx', `${clamp(e.clientX - (r.left + r.width / 2))}px`)
        button.style.setProperty('--ty', `${clamp(e.clientY - (r.top + r.height / 2))}px`)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      last = e
      if (!frame) frame = requestAnimationFrame(update)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', release)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', release)
      cancelAnimationFrame(frame)
      release()
    }
  }, [])

  return null
}
