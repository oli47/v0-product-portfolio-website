'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { Lightbox } from '@/components/lightbox'

export function ClickableImage({ src, alt, width, height, className, priority, objectPosition }: {
  src: string; alt: string; width: number; height: number; className?: string; priority?: boolean; objectPosition?: string
}) {
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <>
      <button
        ref={ref}
        type="button"
        onClick={() => { setOrigin(ref.current?.getBoundingClientRect() ?? null); setOpen(true) }}
        className="block w-full h-full cursor-zoom-in"
        aria-label={`Enlarge image: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          unoptimized={src.endsWith('.gif')}
          width={width}
          height={height}
          quality={95}
          sizes="(max-width: 768px) 100vw, 680px"
          className={`${className} pointer-events-none`}
          style={objectPosition ? { objectPosition } : undefined}
          priority={priority}
        />
      </button>
      {open && <Lightbox src={src} alt={alt} origin={origin} onClose={() => setOpen(false)} />}
    </>
  )
}
