'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'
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
}

export function Lightbox({ src, alt = '', onClose, images, startIndex = 0, children }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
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
      aria-label={direction === 'prev' ? 'Previous image' : 'Next image'}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      className="w-8 h-8 flex items-center justify-center rounded-[2px] bg-[var(--color-000)]/80 text-[var(--color-400)] transition-all duration-300 hover:bg-[var(--color-000)] hover:text-[var(--color-500)]"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ stroke: 'currentColor' }}>
        {direction === 'prev'
          ? <path d="M10 3L5 8l5 5" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
          : <path d="M6 3l5 5-5 5" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
        }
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
      className="overflow-hidden rounded-sm cursor-default"
    >
      {children}
    </div>
  ) : activeSrc ? (
    <div
      ref={containerRef}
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-zoom-out"
      onClick={zoomed ? () => setZoomed(false) : onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Close button */}
      <button
        ref={closeRef}
        onClick={(e) => { e.stopPropagation(); onClose() }}
        aria-label="Close lightbox"
        // The backdrop is the same dark in both themes, so this takes the
        // overlay tokens rather than the page's, which would go near-black here.
        className="absolute top-4 right-4 sm:top-6 sm:right-8 z-30 min-h-[2.75rem] px-2 flex items-center text-eyebrow text-[var(--on-overlay-muted)] hover:text-[var(--on-overlay)] transition-colors duration-[400ms] ease-in-out focus:outline-none focus-visible:text-[var(--on-overlay)]"
      >
        Close ✕
      </button>

      {/* Scrolls rather than clips: a demo's height comes from its own aspect
          ratio, so a tall one can outgrow a short viewport. */}
      <div data-lenis-prevent className="flex flex-col items-center gap-4 w-full max-w-[120rem] px-4 sm:px-6 py-4 max-h-full overflow-y-auto">
        {/* Content row: on desktop arrows flank it, on mobile it stands alone */}
        <div className="flex items-center gap-4 w-full">
          {/* Left arrow — desktop only */}
          <div className="hidden sm:block shrink-0">
            {gallery && !zoomed ? <ArrowBtn direction="prev" onClick={goPrev} /> : <div className="w-8" />}
          </div>

          {/* Content — single element shared by both layouts */}
          <div className="flex-1 min-w-0">
            {contentEl}
          </div>

          {/* Right arrow — desktop only */}
          <div className="hidden sm:block shrink-0">
            {gallery && !zoomed ? <ArrowBtn direction="next" onClick={goNext} /> : <div className="w-8" />}
          </div>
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
