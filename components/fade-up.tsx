'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface FadeUpProps {
  children: ReactNode
  delay?: number
  className?: string
  /**
   * Ties the reveal to scroll position instead of firing once. The case
   * study's a long scroll, so its sections settle in and out continuously
   * as the reader moves past them, rather than popping in once and staying
   * there — same recipe as the default, just driven by how far a section
   * has crossed the viewport instead of a boolean. `delay` is ignored here:
   * a per-frame progress value has nothing for a fixed delay to offset.
   */
  scrollLinked?: boolean
}

// One entrance recipe for the whole site — settle down 10px, scale up from
// 98%, fade in. (Inspired by enzo.fyi's page transition: opacity 0 -> 1,
// translateY(-10px) -> 0, scale(0.98) -> 1, 300ms ease-in-out.) 400ms here
// to match every other transition already on this site (see the `ease-in-out`
// hovers throughout), not 300 — one duration, not two.
const OFFSET_Y = 10
const DURATION = 0.6

export function FadeUp({ children, delay = 0, className, scrollLinked = false }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (scrollLinked) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '-40px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [scrollLinked])

  useEffect(() => {
    if (!scrollLinked) return
    const el = ref.current
    if (!el) return

    let raf = 0
    let last = -1

    const paint = (p: number) => {
      if (p === last) return
      last = p
      if (p >= 1) {
        el.style.opacity = ''
        el.style.transform = ''
        return
      }
      el.style.opacity = p.toFixed(3)
      el.style.transform = `translate3d(0, ${((1 - p) * OFFSET_Y * 2).toFixed(2)}px, 0)`
    }

    const tick = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.95
      const end = vh * 0.7
      paint(Math.min(1, Math.max(0, (start - rect.top) / (start - end))))
      raf = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf)
        if (entry.isIntersecting) tick()
      },
      { rootMargin: '200px 0px 200px 0px' }
    )
    observer.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [scrollLinked])

  if (scrollLinked) {
    return (
      <div ref={ref} className={className} style={{ opacity: 0 }}>
        {children}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? undefined : `translate3d(0, ${OFFSET_Y}px, 0)`,
        transition: `opacity ${DURATION}s var(--ease-reveal) ${delay}s, transform ${DURATION}s var(--ease-reveal) ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}
