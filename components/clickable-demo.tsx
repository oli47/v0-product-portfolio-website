'use client'

import { useState } from 'react'
import { DEMOS } from '@/components/demos/registry'
import { DESKTOP_RATIO as DS_RATIO, PHONE_RATIO } from '@/components/demos/ds/core'
import type { DemoVariant } from '@/components/demos/demo-frame'
import { Lightbox } from '@/components/lightbox'
import type { DemoId } from '@/lib/projects'

/**
 * A coded demo that enlarges on click, the way the screenshots it replaced did.
 *
 * The button wraps the demo from outside its own aria-hidden frame, so nothing
 * inside the reproduction becomes focusable — the rule every demo is built on
 * stays intact, and the walkthrough itself is still a video with nothing to
 * press. Enlarged, the demo takes the `inline` stage and plays with a
 * play/pause button and a scrubber under it, to stop on any moment, and a
 * Desktop / Mobile switch: the desktop layout is what the site shows
 * everywhere, a phone included, and the phone layout is there when asked for.
 *
 * The home page card deliberately does not use this: that demo already sits
 * inside the project's link, and a button inside a link is invalid markup with
 * no accessible way to offer both.
 */

/** Each demo's desktop stage ratio, so the enlarged one can be capped to fit
 *  the window's height as well as its width. */
const desktopRatio = (id: DemoId) => (id === 'signup-story-desktop' ? 1060 / 740 : DS_RATIO)

type Layout = 'desktop' | 'mobile'

export function ClickableDemo({ id, label, pinnedScreen, pinnedValues, variant = 'inline' }: {
  id: DemoId
  /** Names the demo for the button's accessible label. */
  label: string
  /** Hold the demo on one screen instead of playing it. The enlarged copy
   *  ignores it and plays the whole thing, which is what the click is for: a
   *  still that opens into the same still would be a dead control. */
  pinnedScreen?: number
  /** Extra frozen values alongside `pinnedScreen` — see `DemoFrame`. Also
   *  ignored by the enlarged copy, for the same reason `pinnedScreen` is. */
  pinnedValues?: Record<string, string>
  variant?: DemoVariant
}) {
  const [open, setOpen] = useState(false)
  const [layout, setLayout] = useState<Layout>('desktop')
  const Demo = DEMOS[id]
  const ratio = layout === 'mobile' ? PHONE_RATIO : desktopRatio(id)

  // Under the player, not in its bar: a choice of what to watch rather than a
  // playback control, and big enough to read as one.
  const toggle = (
    <div role="group" aria-label="Layout" className="mx-auto mt-4 flex w-fit rounded-[0.25rem] bg-white/10 p-1">
      {(['desktop', 'mobile'] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={layout === l}
          onClick={() => setLayout(l)}
          className={`flex h-10 items-center gap-2 rounded-[0.125rem] px-4 text-body-2 capitalize transition-colors duration-[400ms] ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--on-overlay)] ${layout === l ? 'bg-[var(--on-overlay)] text-[#141414]' : 'text-[var(--on-overlay-muted)] hover:text-[var(--on-overlay)]'}`}
        >
          {l === 'desktop' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" /></svg>
          )}
          {l}
        </button>
      ))}
    </div>
  )

  return (
    <>
      <button
        type="button"
        onClick={() => { setLayout('desktop'); setOpen(true) }}
        // `text-left` is load-bearing: a button centres its text by default, and
        // the screens inside set alignment only where they mean to differ from
        // the page's, so without it a whole dashboard silently centres.
        className="block w-full cursor-zoom-in text-left"
        aria-label={`Enlarge demo: ${label}`}
      >
        {/* The demo takes no pointer events of its own, so the whole surface is
            the button however the reproduction is built. */}
        <div className="pointer-events-none">
          <Demo variant={variant} pinnedScreen={pinnedScreen} pinnedValues={pinnedValues} />
        </div>
      </button>

      {open && (
        <Lightbox alt={label} onClose={() => setOpen(false)}>
          {/* As wide as the window allows, but never taller than it: the
              width is capped by the height the stage's ratio would need,
              less the 44px playback bar and the 56px layout switch under
              it, so the switch is always on screen. Keyed by layout, so a
              switch starts the demo again from the top in the new one. */}
          <div
            key={layout}
            className="demo-viewport mx-auto"
            style={{ width: `min(100%, calc((100dvh - 204px) * ${ratio}))` }}
          >
            <Demo variant={layout === 'mobile' ? 'phone' : 'inline'} controls />
          </div>
          {toggle}
        </Lightbox>
      )}
    </>
  )
}
