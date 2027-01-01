'use client'

import { useEffect, useRef, useState } from 'react'

export function useInView<T extends HTMLElement>({ once = true, threshold = 0.15, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (once) observer.disconnect()
      } else if (!once) {
        setInView(false)
      }
    }, { threshold, rootMargin })
    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin])

  return { ref, inView }
}
