'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'
import { pixelReveal } from '@/lib/pixel-reveal'

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const pending = useRef<(() => void) | null>(null)

  useEffect(() => {
    pending.current?.()
    pending.current = null
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      e.preventDefault()
      e.stopPropagation()
      const rect = a.getBoundingClientRect()
      const x = e.clientX || rect.left + rect.width / 2
      const y = e.clientY || rect.top + rect.height / 2
      pixelReveal(x, y, () => new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, 3000)
        pending.current = () => { clearTimeout(timer); setTimeout(resolve, 0) }
        router.push(url.pathname + url.search + url.hash)
      }), { page: true })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [router])

  return <>{children}</>
}
