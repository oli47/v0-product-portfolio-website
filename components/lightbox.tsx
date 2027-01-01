'use client'

import Image from 'next/image'
import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react'
import { animate } from 'motion'
import { createPortal } from 'react-dom'
import { getLenis } from '@/components/smooth-scroll'

const ZOOM_SCALE = 2.5

interface LightboxProps {
  src?: string
  alt?: string
  onClose: () => void
  images?: string[]
  startIndex?: number
  /** Rendered in place of an image, which is how a coded demo is enlarged. It
   *  gets the dialog and its chrome but none of the zoom, pan or gallery: those
   *  exist to get past a bitmap's resolution, and a demo has none to get past. */
  children?: React.ReactNode
  origin?: DOMRect | null
}

const ZOOM_EASE = [0.22, 0.8, 0.2, 1] as const
const ZOOM_S = 0.62

export function Lightbox({ src, alt = '', onClose: close, images, startIndex = 0, children, origin: flipOrigin }: LightboxProps) {
  const shadeRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<HTMLDivElement>(null)
  const chromeRefs = useRef<HTMLElement[]>([])
  const closing = useRef(false)
  const reduced = useRef(false)

  const flipFrom = useCallback(() => {
    const el = flipRef.current
    if (!el || !flipOrigin) return null
    const box = el.getBoundingClientRect()
    const target = el.querySelector<HTMLElement>('[data-flip-target]') ?? el
    const r = target.getBoundingClientRect()
    if (!r.width) return null
    const scale = flipOrigin.width / r.width
    const tx = flipOrigin.left - box.left - (r.left - box.left) * scale
    const ty = flipOrigin.top - box.top - (r.top - box.top) * scale
    return `translate(${tx}px, ${ty}px) scale(${scale})`
  }, [flipOrigin])

  useLayoutEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const shade = shadeRef.current
    const el = flipRef.current
    const chrome = [...chromeRefs.current.filter(Boolean), ...(el?.querySelectorAll<HTMLElement>('[data-lightbox-chrome]') ?? [])]
    if (reduced.current) return
    chrome.forEach((c) => { c.style.opacity = '0' })
    if (shade) animate(shade, { opacity: [0, 1] }, { duration: ZOOM_S, ease: ZOOM_EASE })
    const from = flipFrom()
    if (el && from) animate(el, { transform: [from, 'translate(0px, 0px) scale(1)'] }, { duration: ZOOM_S, ease: ZOOM_EASE })
    else if (el) animate(el, { opacity: [0, 1], transform: ['scale(0.97)', 'scale(1)'] }, { duration: 0.4, ease: ZOOM_EASE })
    if (chrome.length) animate(chrome, { opacity: [0, 1] }, { duration: 0.3, delay: 0.32 })
  }, [flipFrom])

  const onClose = useCallback(() => {
    if (closing.current) return
    closing.current = true
    const shade = shadeRef.current
    const el = flipRef.current
    const chrome = [...chromeRefs.current.filter(Boolean), ...(el?.querySelectorAll<HTMLElement>('[data-lightbox-chrome]') ?? [])]
    if (reduced.current || !el) { close(); return }
    if (chrome.length) animate(chrome, { opacity: 0 }, { duration: 0.12 })
    if (shade) animate(shade, { opacity: 0 }, { duration: ZOOM_S * 0.85, ease: ZOOM_EASE })
    el.style.transform = 'none'
    const to = flipFrom()
    const run = to
      ? animate(el, { transform: ['translate(0px, 0px) scale(1)', to] }, { duration: ZOOM_S * 0.85, ease: ZOOM_EASE })
      : animate(el, { opacity: 0, transform: 'scale(0.97)' }, { duration: 0.25 })
    run.then(close)
  }, [close, flipFrom])

  const closeRef = useRef<HTMLButtonElement | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(startIndex)
  const [zoomed, setZoomed] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const dragging = useRef(false)
  const didDrag = useRef(false)
  const lastPos = useRef({ x: 0, y: 0 })
  const touchStartX = useRef(0)

  const gallery = !children && images && images.length > 1
  const activeSrc = gallery ? images[current] : src

  const goNext = useCallback(() => {
    if (!gallery || zoomed) return
    setCurrent((current + 1) % images.length)
  }, [gallery, images, current, zoomed])

  const goPrev = useCallback(() => {
    if (!gallery || zoomed) return
    setCurrent((current - 1 + images.length) % images.length)
  }, [gallery, images, current, zoomed])

  const handleImageClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    if (didDrag.current) {
      didDrag.current = false
      return
    }
    if (zoomed) {
      setZoomed(false)
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setOrigin({ x, y })
    setZoomed(true)
  }, [zoomed])

  // Drag to pan when zoomed (desktop)
  useEffect(() => {
    if (!zoomed) return
    const container = containerRef.current
    if (!container) return

    const onMouseDown = (e: MouseEvent) => {
      e.preventDefault()
      dragging.current = true
      didDrag.current = false
      lastPos.current = { x: e.clientX, y: e.clientY }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!dragging.current) return
      const dx = e.clientX - lastPos.current.x
      const dy = e.clientY - lastPos.current.y
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) didDrag.current = true
      lastPos.current = { x: e.clientX, y: e.clientY }

      const rect = container.getBoundingClientRect()
      const pxPerPctX = rect.width / 100
      const pxPerPctY = rect.height / 100

      setOrigin(prev => ({
        x: Math.max(0, Math.min(100, prev.x - dx / pxPerPctX)),
        y: Math.max(0, Math.min(100, prev.y - dy / pxPerPctY)),
      }))
    }

    const onMouseUp = () => { dragging.current = false }

    container.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      container.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [zoomed])

  // Swipe on mobile
  const onTouchStart = (e: React.TouchEvent) => {
    if (zoomed) return
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (zoomed) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 50) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) { setZoomed(false); return }
        onClose()
        return
      }
      if (e.key === 'ArrowRight') { goNext(); return }
      if (e.key === 'ArrowLeft') { goPrev(); return }

      // Focus cycles inside the dialog rather than parking on Close: the demo
      // lightbox puts a layout toggle in here, and a trap that never moves would
      // leave it unreachable from the keyboard.
      if (e.key === 'Tab') {
        e.preventDefault()
        const items = [...(dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        ) ?? [])].filter((el) => el.offsetParent !== null)
        if (!items.length) return
        const from = items.indexOf(document.activeElement as HTMLElement)
        const step = e.shiftKey ? -1 : 1
        items[(from + step + items.length) % items.length].focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    // The page under the lightbox must not glide away with the wheel.
    getLenis()?.stop()
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
      getLenis()?.start()
      previouslyFocused?.focus()
    }
  }, [onClose, zoomed, goNext, goPrev])

  // Reset zoom when switching slides
  useEffect(() => {
    setZoomed(false)
  }, [current])

  const ArrowBtn = ({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) => (
    <button
      type="button"
      data-dir={direction}
      aria-label={direction === 'prev' ? 'Previous image' : 'Next image'}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      className="round-btn"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={direction === 'prev' ? { transform: 'rotate(180deg)' } : undefined}>
        <path d="M3 12h17M13 5l7 7-7 7" />
      </svg>
    </button>
  )

  // Shared content element: a demo if one was handed in, the image otherwise.
  const contentEl = children ? (
    // This box runs the width of the row, wider than a demo capped by the
    // window's height, so a click in the empty band either side of the demo
    // lands on the box itself and has to close like the backdrop does. Only a
    // click on the demo or its controls is kept.
    <div
      onClick={(e) => { if (e.target !== e.currentTarget) e.stopPropagation() }}
      className="cursor-default"
    >
      {children}
    </div>
  ) : activeSrc ? (
    <div
      ref={containerRef}
      data-flip-target
      onClick={handleImageClick}
      className={`overflow-hidden rounded-sm select-none ${zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
    >
      <Image
        key={activeSrc}
        src={activeSrc}
        alt={alt}
        width={1920}
        height={1080}
        draggable={false}
        unoptimized={activeSrc.endsWith('.gif') || activeSrc.endsWith('.png')}
        sizes="(max-width: 768px) 100vw, 1200px"
        className="w-full h-auto pointer-events-none"
        style={{
          transform: zoomed ? `scale(${ZOOM_SCALE})` : 'scale(1)',
          transformOrigin: `${origin.x}% ${origin.y}%`,
          transition: dragging.current ? 'none' : 'transform 300ms ease-out',
        }}
      />
    </div>
  ) : null

  // Portalled to <body>: a fixed overlay inside a transformed ancestor (the
  // full-bleed demo row, a FadeUp) is positioned against that ancestor, not the
  // viewport, and came out as a strip the height of the row.
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt || 'Image'}
      className="fixed inset-0 z-50 flex items-center justify-center cursor-zoom-out"
      onClick={zoomed ? () => setZoomed(false) : onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div ref={shadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[var(--shade)] backdrop-blur-[32px]" />

      <button
        ref={(el) => { closeRef.current = el; if (el) chromeRefs.current[0] = el }}
        onClick={(e) => { e.stopPropagation(); onClose() }}
        aria-label="Close lightbox"
        data-dir="close"
        className="round-btn absolute top-[clamp(10px,1.5vw,22px)] right-[clamp(10px,1.5vw,22px)] z-30"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
      </button>

      {/* Scrolls rather than clips: a demo's height comes from its own aspect
          ratio, so a tall one can outgrow a short viewport. */}
      <div data-lenis-prevent className={`relative flex flex-col items-center gap-4 w-full max-h-full overflow-y-auto ${children ? 'px-3 sm:px-16 py-3' : 'max-w-[120rem] px-4 sm:px-6 py-4'}`}>
        {/* Content row: on desktop arrows flank it, on mobile it stands alone */}
        <div className="flex items-center gap-4 w-full">
          {/* Left arrow — desktop only */}
          {!children && (
            <div className="hidden sm:block shrink-0">
              {gallery && !zoomed ? <ArrowBtn direction="prev" onClick={goPrev} /> : <div className="w-11" />}
            </div>
          )}

          {/* Content — single element shared by both layouts */}
          <div ref={flipRef} className="flex-1 min-w-0 origin-top-left will-change-transform">
            {contentEl}
          </div>

          {/* Right arrow — desktop only */}
          {!children && (
            <div className="hidden sm:block shrink-0">
              {gallery && !zoomed ? <ArrowBtn direction="next" onClick={goNext} /> : <div className="w-11" />}
            </div>
          )}
        </div>

        {/* Navigation below image */}
        {gallery && !zoomed && (
          <div className="flex items-center gap-4">
            {/* Arrows — mobile only */}
            <div className="sm:hidden">
              <ArrowBtn direction="prev" onClick={goPrev} />
            </div>

            {/* Square indicators — both */}
            <div className="flex items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to image ${i + 1}`}
                  onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
                  className="w-[6px] h-[6px] rounded-[1px] transition-colors duration-300"
                  style={{
                    backgroundColor: i === current ? 'var(--accent)' : 'var(--color-200)',
                  }}
                />
              ))}
            </div>

            {/* Arrows — mobile only */}
            <div className="sm:hidden">
              <ArrowBtn direction="next" onClick={goNext} />
            </div>
          </div>
        )}
      </div>
    </div>
    ,
    document.body,
  )
}
