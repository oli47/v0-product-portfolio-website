'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Eased wheel scrolling for the whole site, through Lenis.
 *
 * A mouse wheel moves the page in hard steps by default; this glides it to
 * the same place over 1.2 s instead. Touch keeps the device's own scrolling,
 * and reduced motion keeps native scrolling everywhere.
 *
 * One instance for the app, reachable through `getLenis` so the back-to-top
 * button and the lightbox can drive it rather than fight it.
 */

let instance: Lenis | null = null
export const getLenis = () => instance

export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.9 })
    instance = lenis

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      instance = null
    }
  }, [])

  // A new page starts at its top, not wherever the last glide was heading.
  useEffect(() => {
    instance?.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  return null
}
