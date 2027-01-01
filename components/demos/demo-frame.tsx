'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DemoCursor, TargetRegistry } from '@/components/demos/demo-cursor'
import { PlayPause } from '@/components/play-pause'
import { SCREEN_FRAME } from '@/lib/surfaces'
import { useDemoScript, type DemoClock, type DemoState, type Step } from '@/components/demos/use-demo-script'

/**
 * Shell for a coded product-UI demo.
 *
 * The screens are authored at a fixed design size and scaled to whatever width
 * the column gives them, so proportions stay identical to the original app. The
 * design size itself switches with the column: a wide column gets the desktop
 * layout, a narrow one gets the phone layout rather than a shrunken desktop.
 *
 * It plays like a video, with nothing for the visitor to click. Left alone it
 * loops while on screen; give it `play` and it becomes controlled, which is how
 * the home page card animates on hover and sits still otherwise.
 *
 * The frame knows only the three numbers it needs to build the stage. Everything
 * else a screen measures — type sizes, column widths, vertical rhythm — lives in
 * that screen's own metrics type, which is why the frame is generic over it: a
 * dashboard and a signup form have almost no measurements in common.
 */

// Layout effects run before paint, so the frame never flashes the desktop
// layout on a phone. On the server there is nothing to measure.
const useMeasure = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** All the frame itself needs from a screen's metrics. */
export interface StageMetrics {
  mobile: boolean
  stageW: number
  stageH: number
}

/**
 * Which stage a consumer needs.
 *
 * Every variant but `phone` is the desktop layout, whatever the column width:
 * on a phone too, so the site shows one product everywhere.
 *
 * `inline`  the in-body blocks.
 * `compact` the case study hero.
 * `card`    the home page project card.
 * `phone`   the phone layout, which only the enlarged demo's Desktop / Mobile
 *           switch asks for.
 */
export type DemoVariant = 'inline' | 'compact' | 'card' | 'phone'

/** A screen module's layout picker: column width and variant in, its own metrics out. */
export type MetricsFor<M extends StageMetrics> = (hostWidth: number, variant: DemoVariant) => M

interface DemoFrameProps<M extends StageMetrics> {
  script: Step[]
  /** The frame's state whenever the script is not running: its poster frame.
   *  Must be a module constant — it feeds the script effect's deps. */
  restState: Partial<DemoState>
  /** Resolves the layout for the measured column. Must be a module function. */
  metrics: MetricsFor<M>
  /** Hold the script's last frame through the beat between passes, rather than
   *  dropping back to the poster. For scripts that do not end where they start. */
  holdLastFrame?: boolean
  children: (state: DemoState, m: M) => React.ReactNode
  /** Plays exactly while true. Omit it and the frame plays while on screen. */
  play?: boolean
  /**
   * Freeze the frame on one screen of the script, by its `screen` index.
   *
   * This is how a case study puts the same demo beside three different
   * paragraphs: one instance plays, the others hold the single screen the
   * paragraph next to them is about. It overrides the resolved state rather
   * than seeking the script, because a script is a list of timed steps with no
   * addressable frames in it. The only way to reach the sixth step by playing
   * is to sit through the five before it.
   *
   * Pinning stops the script outright, and does not leave that to the caller.
   * A running script under a frozen screen still moves the cursor and fills
   * fields, so the pointer would travel to a card on a screen that is no longer
   * showing and press it to no effect.
   */
  pinnedScreen?: number
  /**
   * Extra `values` frozen alongside `pinnedScreen`, merged over `restState`'s.
   *
   * A pinned frame does not replay the script up to its screen — it just
   * shows `restState` with `screen` overridden — so a screen whose look also
   * depends on a flag the script sets mid-run with `set` (not a `screen` it
   * explicitly changes to) cannot be reached by `pinnedScreen` alone. This is
   * for that: a caller that wants "the form, with the phone number already
   * gone" rather than only "the form".
   */
  pinnedValues?: Record<string, string>
  variant?: DemoVariant
  /**
   * A play/pause button and a scrubber under the stage, for the enlarged demo.
   * They sit outside the aria-hidden frame, so the frame's rule that nothing
   * inside it is focusable still holds. Plays regardless of scroll position,
   * and starts paused under reduced motion instead of never starting.
   */
  controls?: boolean
  controlsExtra?: React.ReactNode
  paused?: boolean
  /**
   * The type colour and family every screen inherits.
   *
   * Required, and it has no default on purpose. A demo reproduces another
   * product's interface, and that product has no dark mode — but the frame is
   * generic and has no business knowing which product. Anchoring here rather
   * than in each screen is what stops the app chrome, which wraps the screens
   * from outside their own colour-setting roots, from turning near-white the
   * moment the portfolio does; making it required is what stops the next demo
   * from rediscovering that.
   */
  ink: string
  typeface: string
}

/** What a demo component takes and forwards straight to its frame. */
export type DemoProps = Pick<DemoFrameProps<StageMetrics>, 'play' | 'paused' | 'controlsExtra' | 'pinnedScreen' | 'pinnedValues' | 'variant' | 'controls'>

export function DemoFrame<M extends StageMetrics>({
  script, restState, metrics, children, play, pinnedScreen, pinnedValues, variant = 'inline',
  holdLastFrame = false, ink, typeface, controls = false, paused = false, controlsExtra,
}: DemoFrameProps<M>) {
  const hostRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const [hostWidth, setHostWidth] = useState(0)
  const [inView, setInView] = useState(false)
  const [reduced, setReduced] = useState(false)

  const m = metrics(hostWidth, variant)
  const scale = hostWidth > 0 ? hostWidth / m.stageW : 1

  const pinned = pinnedScreen !== undefined

  // Reduced motion never plays, so it lands on the poster like anything else.
  const enabled = !pinned && (controls || ((play ?? inView) && !reduced))
  const { state: resting, clock } = useDemoScript(script, enabled, restState, holdLastFrame, !reduced)
  const clockRef = useRef(clock)
  clockRef.current = clock
  useEffect(() => {
    if (!enabled || controls) return
    if (paused) clockRef.current.pause()
    else clockRef.current.play()
  }, [paused, enabled, controls])
  const state = pinned
    ? { ...resting, screen: pinnedScreen, values: { ...resting.values, ...pinnedValues }, pinned: true }
    : resting

  // Scale the fixed-size stage down to the column width.
  useMeasure(() => {
    const host = hostRef.current
    if (!host) return
    const measure = () => setHostWidth(host.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  // Only animate what the visitor can actually see. Skipped entirely when the
  // caller drives playback, and when there is no playback to drive.
  useEffect(() => {
    const host = hostRef.current
    if (!host || play !== undefined || pinned || controls) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 }
    )
    observer.observe(host)
    return () => observer.disconnect()
  }, [play, pinned, controls])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const frame = (
    <div
      ref={hostRef}
      aria-hidden
      className="relative w-full select-none overflow-hidden rounded-[0.125rem] bg-white [contain:layout_paint]"
      style={{ aspectRatio: `${m.stageW} / ${m.stageH}` }}
    >
      <TargetRegistry>
        <div
          ref={stageRef}
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: m.stageW,
            height: m.stageH,
            transform: `scale(${scale})`,
            fontFamily: typeface,
            color: ink,
            // Before the first measurement the stage is full size inside a much
            // smaller host. The host keeps its aspect ratio either way, so
            // hiding costs a frame and no layout shift.
            visibility: hostWidth ? undefined : 'hidden',
          }}
        >
          {children(state, m)}
          <DemoCursor
            target={state.cursor}
            pressed={state.pressed !== null}
            stageRef={stageRef}
            scale={scale}
            touch={m.mobile}
          />
        </div>
      </TargetRegistry>
    </div>
  )

  if (!controls) return frame
  return (
    <div className="flex flex-col gap-[21px]">
      <div
        data-flip-target
        className={`cursor-pointer ${SCREEN_FRAME}`}
        onClick={() => (clock.playing ? clock.pause() : clock.play())}
      >
        {frame}
      </div>
      <div data-lightbox-chrome className="-mx-[5px] flex items-center gap-4">
        <DemoControls clock={clock} extra={controlsExtra} />
        <PlayPause
          playing={clock.playing}
          onToggle={() => (clock.playing ? clock.pause() : clock.play())}
          label="demo"
          className="!static shrink-0 !size-14"
        />
      </div>
    </div>
  )
}

const SEEK_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'])

const fmt = (ms: number) => {
  const s = Math.floor(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/**
 * Play/pause and a scrubber over the script's clock. The bar and the time are
 * written straight to the DOM every animation frame rather than through state,
 * so the demo itself only re-renders when its frame changes.
 */
function DemoControls({ clock, extra }: { clock: DemoClock; extra?: React.ReactNode }) {
  const range = useRef<HTMLInputElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const scrubbing = useRef<{ resume: boolean } | null>(null)

  useEffect(() => {
    let id = 0
    const draw = () => {
      const t = clock.time()
      if (range.current && !scrubbing.current) {
        range.current.value = String(t)
        range.current.style.setProperty('--p', `${(t / clock.duration) * 100}%`)
      }
      if (label.current) label.current.textContent = `${fmt(t)} / ${fmt(clock.duration)}`
      id = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(id)
  }, [clock])

  const seek = (e: React.FormEvent<HTMLInputElement>) => {
    const v = Number(e.currentTarget.value)
    e.currentTarget.style.setProperty('--p', `${(v / clock.duration) * 100}%`)
    clock.seek(v)
  }
  // Dragging holds the demo still under the thumb, and picks playback back up
  // on release if it was playing before.
  const grab = () => {
    if (scrubbing.current) return
    scrubbing.current = { resume: clock.playing }
    clock.pause()
  }
  const release = () => {
    if (scrubbing.current?.resume) clock.play()
    scrubbing.current = null
  }

  return (
    <div className="demo-controls flex h-14 min-w-0 flex-1 items-center gap-5 rounded-full bg-white/10 pl-6 pr-2 text-[var(--on-overlay)]">
      <input
        ref={range}
        type="range"
        min={0}
        max={clock.duration}
        step={10}
        defaultValue={0}
        aria-label="Demo position"
        onPointerDown={grab}
        onPointerUp={release}
        onKeyDown={(e) => { if (SEEK_KEYS.has(e.key)) grab() }}
        onKeyUp={(e) => { if (SEEK_KEYS.has(e.key)) release() }}
        onInput={seek}
        className="demo-scrub min-w-0 flex-1"
      />
      <span ref={label} className="text-eyebrow shrink-0 tabular-nums text-[var(--on-overlay-muted)]" />
      {extra}
    </div>
  )
}