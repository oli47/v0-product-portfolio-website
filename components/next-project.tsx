'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { pixelCircle } from '@/lib/pixel-reveal'
import type { Project } from '@/lib/projects'

const PIXEL = 4
const EMPTY = 'polygon(0 0, 0 0, 0 0)'

const clip = (cx: number, cy: number, r: number) =>
  r <= 0 ? EMPTY : `polygon(${pixelCircle(cx, cy, r, PIXEL).map(([x, y]) => `${x}px ${y}px`).join(', ')})`

function PixelFill({ hostRef }: { hostRef: React.RefObject<HTMLAnchorElement | null> }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const fill = ref.current
    if (!host || !fill) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let r = 0
    let cx = 0
    let cy = 0

    const animateTo = (target: number, duration: number) => {
      cancelAnimationFrame(raf)
      const from = r
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const e = target > from ? 1 - Math.pow(1 - t, 3) : t * t * t
        r = from + (target - from) * e
        fill.style.clipPath = clip(cx, cy, r)
        if (t < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const origin = (e: PointerEvent | FocusEvent) => {
      const box = host.getBoundingClientRect()
      if ('clientX' in e) { cx = e.clientX - box.left; cy = e.clientY - box.top }
      else { cx = box.width / 2; cy = box.height / 2 }
      return Math.hypot(Math.max(cx, box.width - cx), Math.max(cy, box.height - cy)) + PIXEL
    }
    const enter = (e: PointerEvent | FocusEvent) => {
      const max = origin(e)
      if (reduced) { r = max; fill.style.clipPath = 'none'; return }
      animateTo(max, 600)
    }
    const leave = (e: PointerEvent | FocusEvent) => {
      if ('clientX' in e) origin(e)
      if (reduced) { r = 0; fill.style.clipPath = EMPTY; return }
      animateTo(0, 450)
    }
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    host.addEventListener('focus', enter)
    host.addEventListener('blur', leave)
    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      host.removeEventListener('focus', enter)
      host.removeEventListener('blur', leave)
    }
  }, [hostRef])

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[var(--accent)]"
      style={{ clipPath: EMPTY }}
    />
  )
}

function Card({ project, dir }: { project: Project; dir: 'prev' | 'next' }) {
  const next = dir === 'next'
  const hostRef = useRef<HTMLAnchorElement>(null)
  return (
    <Link
      ref={hostRef}
      href={`/projects/${project.slug}`}
      aria-label={`${next ? 'Next' : 'Previous'}: ${project.title}`}
      className={`group relative flex min-h-[8.5rem] flex-col justify-between gap-6 overflow-hidden rounded-sm bg-[var(--color-000)] p-5 sm:min-h-[9.5rem] sm:p-6 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-500)] ${next ? 'items-end text-right' : ''}`}
    >
      <PixelFill hostRef={hostRef} />

      <span className={`relative flex items-center gap-2 text-eyebrow text-[var(--color-300)] transition-colors duration-300 delay-150 group-hover:text-[var(--white)] group-focus-visible:text-[var(--white)] ${next ? 'flex-row-reverse' : ''}`}>
        <span className="relative flex size-4 items-center justify-center overflow-hidden">
          {[0, 1].map((i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className={`absolute transition-transform duration-500 ease-[var(--ease-out-soft)] ${
                next
                  ? i ? '-translate-x-full group-hover:translate-x-0' : 'group-hover:translate-x-full'
                  : i ? 'translate-x-full group-hover:translate-x-0' : 'group-hover:-translate-x-full'
              }`}
            >
              <path d={next ? 'M3 12h17M13 5l7 7-7 7' : 'M21 12H4M11 5l-7 7 7 7'} />
            </svg>
          ))}
        </span>
        {next ? 'Next' : 'Previous'}
      </span>

      <span className="relative text-body-2 font-medium text-[var(--color-500)] text-balance transition-colors duration-300 delay-150 group-hover:text-[var(--white)] group-focus-visible:text-[var(--white)]">
        {(() => {
          const i = project.title.indexOf(' ')
          return i < 0 ? project.title : <>{project.title.slice(0, i)}<br />{project.title.slice(i + 1)}</>
        })()}
      </span>
    </Link>
  )
}

export function NextProject({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav aria-label="More case studies" className="mt-12 grid grid-cols-2 gap-2 sm:gap-3">
      <Card project={prev} dir="prev" />
      <Card project={next} dir="next" />
    </nav>
  )
}
