'use client'

import { useEffect, useRef } from 'react'
import { CELL, createDither } from '@/lib/dither-gl'

export function DitherHero({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const content = contentRef.current
    if (!section || !canvas || !content) return
    const dither = createDither(canvas, 'hero')
    if (!dither) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const themeObserver = new MutationObserver(() => { dither.readPalette(); draw(clock) })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    let progress = 0
    let raf = 0
    let clock = 10000
    let last = 0
    const stage = canvas.parentElement as HTMLElement
    const mouse = { x: -1, y: -1, tx: -1, ty: -1, a: 0, ta: 0 }

    const resize = () => { dither.resize(section.clientWidth, section.clientHeight) }

    const draw = (time: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.08
      mouse.y += (mouse.ty - mouse.y) * 0.08
      mouse.a += (mouse.ta - mouse.a) * 0.06
      dither.draw(time, progress, [mouse.x, mouse.y, mouse.a])
    }

    const applyScroll = () => {
      const h = section.clientHeight || 1
      progress = Math.min(1, Math.max(0, window.scrollY / h))
      content.style.opacity = String(Math.max(0, 1 - progress * 1.6))
      content.style.filter = progress > 0.01 ? `blur(${(progress * 8).toFixed(1)}px)` : 'none'
      content.style.transform = `translate3d(0, ${(progress * -60).toFixed(1)}px, 0)`
      stage.style.transform = `scale(${(1 + progress * 0.08).toFixed(4)})`
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = last ? Math.min(now - last, 50) : 0
      last = now
      if (progress >= 1) return
      clock += dt
      draw(clock)
    }

    resize()
    applyScroll()
    draw(clock)

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      mouse.tx = (e.clientX - rect.left) / CELL
      mouse.ty = (e.clientY - rect.top) / CELL
      if (mouse.x < 0) { mouse.x = mouse.tx; mouse.y = mouse.ty }
      mouse.ta = 1
    }
    const onLeave = () => { mouse.ta = 0 }
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)

    const onScroll = () => {
      applyScroll()
      if (reduced) draw(clock)
    }
    const onResize = () => {
      resize()
      draw(clock)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    if (!reduced) raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      themeObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative h-[min(80svh,52rem)] min-h-[30rem] w-full overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 origin-center will-change-transform">
        <canvas ref={canvasRef} className="absolute left-0 top-0" style={{ imageRendering: 'pixelated' }} />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, var(--background) 1px, transparent 1px), linear-gradient(to bottom, var(--background) 1px, transparent 1px)',
            backgroundSize: `${CELL}px ${CELL}px`,
          }}
        />
      </div>
      <div className="relative flex h-full items-center justify-center px-5 pt-10">
        <div ref={contentRef} className="hero-arrive max-w-[60rem] text-center will-change-[transform,filter,opacity]">
          {children}
        </div>
      </div>
    </section>
  )
}
