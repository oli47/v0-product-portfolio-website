'use client'

import { useEffect, useRef } from 'react'
import { CELL, createDither } from '@/lib/dither-gl'

export function DitherBand({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    const dither = createDither(canvas, 'band')
    if (!dither) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let clock = 10000
    let last = 0
    let raf = 0

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (last && now - last < 15) return
      clock += last ? Math.min(now - last, 50) : 0
      last = now
      dither.draw(clock)
    }
    const start = () => { if (!raf && !reduced) { last = 0; raf = requestAnimationFrame(frame) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    const ro = new ResizeObserver(() => { dither.resize(host.clientWidth, host.clientHeight); dither.draw(clock) })
    ro.observe(host)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(host)
    const themeObserver = new MutationObserver(() => { dither.readPalette(); dither.draw(clock) })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      themeObserver.disconnect()
    }
  }, [])

  return (
    <div ref={hostRef} aria-hidden="true" className={`relative overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="absolute left-0 top-0" style={{ imageRendering: 'pixelated' }} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, var(--background) 1px, transparent 1px), linear-gradient(to bottom, var(--background) 1px, transparent 1px)',
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      />
    </div>
  )
}
