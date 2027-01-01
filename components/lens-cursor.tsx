'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function useLensCursor<A extends HTMLElement>() {
  const areaRef = useRef<A>(null)
  const lensRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const area = areaRef.current
    if (!area) return
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let raf = 0
    const tick = () => {
      const lens = lensRef.current
      if (!lens) { raf = 0; return }
      x += (tx - x) * 0.32
      y += (ty - y) * 0.32
      lens.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(tick)
      else raf = 0
    }
    const move = (e: PointerEvent) => {
      const lens = lensRef.current
      if (!lens || e.pointerType !== 'mouse') return
      tx = e.clientX
      ty = e.clientY
      if (lens.dataset.on !== 'true') {
        x = tx
        y = ty
        lens.dataset.on = 'true'
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const set = (key: 'on' | 'pressed', value: string) => { if (lensRef.current) lensRef.current.dataset[key] = value }
    const leave = () => { set('on', 'false'); set('pressed', 'false') }
    const down = () => set('pressed', 'true')
    const up = () => set('pressed', 'false')
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', leave)
    area.addEventListener('pointerdown', down)
    area.addEventListener('pointerup', up)
    return () => {
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
      area.removeEventListener('pointerdown', down)
      area.removeEventListener('pointerup', up)
    }
  }, [])

  return { areaRef, lensRef }
}

export function LensCursor({ lensRef, icon = 'arrow' }: { lensRef: React.RefObject<HTMLDivElement>; icon?: 'arrow' | 'expand' }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return createPortal(
    <div ref={lensRef} aria-hidden="true" className="lens-cursor">
      <span className="lens" />
      {icon === 'arrow' ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 19 19 5" />
          <path d="M8 5h11v11" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 14v6h6M4 20l6-6" />
          <path d="M20 10V4h-6M20 4l-6 6" />
        </svg>
      )}
    </div>,
    document.body,
  )
}
