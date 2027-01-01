'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { DEMOS } from '@/components/demos/registry'
import { CardSentence } from '@/components/card-sentence'
import { LensCursor, useLensCursor } from '@/components/lens-cursor'
import { PlayPause } from '@/components/play-pause'
import { MAT, SCREEN } from '@/components/process-blocks'
import { useInView } from '@/lib/use-in-view'
import type { Project } from '@/lib/projects'

export function ProjectRow({ project }: { project: Project }) {
  const { areaRef, lensRef } = useLensCursor<HTMLAnchorElement>()
  const reveal = useInView<HTMLDivElement>()
  const onScreen = useInView<HTMLDivElement>({ once: false, threshold: 0.35, rootMargin: '0px' })
  const [hovered, setHovered] = useState(false)
  const [paused, setPaused] = useState(false)
  const Demo = project.demo ? DEMOS[project.demo] : null

  return (
    <div ref={reveal.ref} data-in-view={reveal.inView} className="reveal">
      <div>
        <div ref={onScreen.ref} className="group/card relative">
          <Link
            ref={areaRef}
            href={`/projects/${project.slug}`}
            aria-label={`View case study: ${project.title}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`frame-hover group block overflow-hidden ${MAT} p-5 sm:p-[8%] sm:cursor-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-500)]`}
          >
            <div className="reveal-media">
              <div className={SCREEN}>
                {Demo ? (
                  <Demo variant="card" play={onScreen.inView} paused={paused} />
                ) : (
                  <Image
                    src={project.thumbnailImage}
                    alt=""
                    width={1520}
                    height={950}
                    quality={95}
                    sizes="(max-width: 640px) 100vw, 600px"
                    className="h-auto w-full"
                  />
                )}
              </div>
            </div>
          </Link>
          {Demo && (
            <PlayPause
              playing={!paused}
              onToggle={() => setPaused((p) => !p)}
              label={`${project.title} walkthrough`}
              className={paused ? '' : 'opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100'}
            />
          )}
        </div>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="group/caption mt-4 flex flex-col gap-2 sm:mt-5"
      >
        <span className="font-display text-[1.375rem] leading-[1.15] text-[var(--color-500)]">{project.title}</span>
        <span className="text-body-2 text-[var(--color-300)] text-pretty transition-colors duration-300 group-hover/caption:text-[var(--color-500)]">
          <CardSentence text={project.card.text} scramble active={hovered} />
        </span>
      </Link>

      <LensCursor lensRef={lensRef} />
    </div>
  )
}
