'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

/**
 * Plays a scripted walkthrough of a product UI: moves a fake cursor between
 * targets, types into fields, and swaps screens. Nothing here knows about a
 * specific app — the screens read `DemoState` and render themselves.
 *
 * The script is compiled up front into a timeline of frames, so playback is a
 * clock read against it: it can pause, and seek to any moment, which the
 * enlarged demo's scrubber needs. Keystroke rhythm is uneven but fixed, or the
 * same moment would show different text on every seek.
 *
 * Cursor position is stored as a *target key*, not coordinates. The cursor
 * component resolves the key against the live DOM, so the script stays correct
 * when the stage is rescaled or the layout reflows.
 */

export type Step =
  | { kind: 'wait';   ms: number }
  | { kind: 'move';   target: string }
  | { kind: 'click';  target: string }
  | { kind: 'type';   field: string; text: string; cps?: number }
  | { kind: 'set';    field: string; text: string }
  | { kind: 'screen'; index: number }

export interface DemoState {
  screen: number
  values: Record<string, string>
  /** Field key showing a focus ring and a caret. */
  focus: string | null
  /** Target key currently held down, for the pressed-state style. */
  pressed: string | null
  /** Target key the cursor sits on, or null before the first move. */
  cursor: string | null
  /** Which pass of the loop is running; 0 while the demo sits at rest. Screens
   *  watch it to restart anything that should play once per pass. */
  run: number
  /**
   * True when the frame is held on one screen and the script is not running.
   *
   * A screen whose look depends on how far the script has counted has to know
   * this, because pinning hands it a `screen` without the `values` that screen
   * would have collected on the way. The setup screen is the case that forced
   * it: pinned, it read `values[READY]` as zero and drew four empty tiles,
   * which is the one frame of that beat nobody should ever be shown.
   */
  pinned: boolean
}

const EMPTY: DemoState = { screen: 0, values: {}, focus: null, pressed: null, cursor: null, run: 0, pinned: false }

/** Cursor travel time. Matches the CSS transition in demo-cursor.tsx. */
export const MOVE_MS = 480
const PRESS_MS = 90
const AFTER_CLICK_MS = 160
const SCREEN_MS = 220   // lets the cross-fade finish before the next step
const BETWEEN_PASSES_MS = 600
const DEFAULT_CPS = 20

/** Keystrokes land unevenly, otherwise typing reads as a machine, not a person.
 *  Seeded by keystroke so a seek always lands on the same text. */
const keystrokeDelay = (cps: number, k: number) => {
  const r = Math.sin(k * 12.9898 + 1) * 43758.5453
  return (1000 / cps) * (0.7 + (r - Math.floor(r)) * 0.7)
}

interface Frame { at: number; state: DemoState }
interface Timeline { frames: Frame[]; duration: number; endCursor: string | null }

/** Runs the script on paper: every state it passes through, and when. */
function compile(script: Step[], poster: DemoState, holdLastFrame: boolean): Timeline {
  let t = 0
  let s = poster
  let cursorAt: string | null = null
  let keys = 0
  const frames: Frame[] = [{ at: 0, state: s }]
  const push = (patch: Partial<DemoState>) => {
    s = { ...s, ...patch }
    const last = frames[frames.length - 1]
    if (last.at === t) last.state = s
    else frames.push({ at: t, state: s })
  }

  for (const step of script) {
    switch (step.kind) {
      case 'wait':
        t += step.ms
        break
      case 'move':
        cursorAt = step.target
        push({ cursor: step.target })
        t += MOVE_MS
        break
      case 'click':
        // Travel first when the pointer is somewhere else. Pressing at the
        // same moment the cursor is sent means the click lands while it is
        // still in flight, and the UI appears to act on its own.
        if (cursorAt !== step.target) {
          cursorAt = step.target
          push({ cursor: step.target })
          t += MOVE_MS
        }
        push({ pressed: step.target })
        t += PRESS_MS
        push({ pressed: null })
        t += AFTER_CLICK_MS
        break
      case 'type': {
        push({ focus: step.field, values: { ...s.values, [step.field]: '' } })
        const cps = step.cps ?? DEFAULT_CPS
        for (const char of step.text) {
          t += keystrokeDelay(cps, keys++)
          push({ values: { ...s.values, [step.field]: s.values[step.field] + char } })
        }
        break
      }
      case 'set':
        push({ values: { ...s.values, [step.field]: step.text } })
        break
      case 'screen':
        // The cursor survives a screen change. It has just clicked whatever
        // opened the new screen, and blinking out of existence there reads as
        // a glitch rather than as a pointer that stopped moving.
        push({ screen: step.index, focus: null, pressed: null })
        t += SCREEN_MS
        break
    }
  }

  // Back to the poster for the beat between passes, keeping the cursor,
  // unless the script ends somewhere its poster does not begin.
  if (!holdLastFrame) push({ ...poster, cursor: s.cursor })
  t += BETWEEN_PASSES_MS
  return { frames, duration: Math.round(t), endCursor: s.cursor }
}

/** The last frame at or before `ms`. */
function frameAt(frames: Frame[], ms: number) {
  let lo = 0, hi = frames.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (frames[mid].at <= ms) lo = mid
    else hi = mid - 1
  }
  return lo
}

/** Playback controls over a running script, for the enlarged demo's scrubber. */
export interface DemoClock {
  /** One pass of the script, in ms. */
  duration: number
  playing: boolean
  /** Where in the current pass playback is, in ms. Read it per animation frame. */
  time: () => number
  play: () => void
  pause: () => void
  seek: (ms: number) => void
}

/**
 * @param rest  What the demo shows while the script is not running: its poster
 *              frame. Pass a module constant, not an object literal, or every
 *              render restarts the script.
 * @param holdLastFrame  Whether the beat between passes stays on the script's
 *              last frame instead of dropping back to the poster. Off by
 *              default, which is right when a script ends where its poster
 *              begins. A script that ends somewhere else — freemium finishes on
 *              a success screen and restarts on a loading one — would otherwise
 *              flash the poster for that beat, halfway through its own ending.
 * @param autoplay  Whether an enabled script starts playing or waits on the
 *              clock's `play`. Only the scrubber ever turns it off.
 */
export function useDemoScript(
  script: Step[],
  enabled: boolean,
  rest?: Partial<DemoState>,
  holdLastFrame = false,
  autoplay = true,
): { state: DemoState; clock: DemoClock } {
  const poster = useMemo(() => ({ ...EMPTY, ...rest }), [rest])
  const timeline = useMemo(() => compile(script, poster, holdLastFrame), [script, poster, holdLastFrame])

  // Where playback is: `base` ms into the run, plus however long it has been
  // playing since `startedAt`. Passes are just multiples of the duration.
  const clockRef = useRef<{ base: number; startedAt: number | null }>({ base: 0, startedAt: null })
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [pos, setPos] = useState<{ pass: number; index: number } | null>(null)
  const [playing, setPlaying] = useState(false)

  const elapsed = useCallback(() => {
    const c = clockRef.current
    return c.base + (c.startedAt === null ? 0 : performance.now() - c.startedAt)
  }, [])

  // Shows the frame the clock is on, and wakes up again for the next one.
  // Only a change of frame renders, so the demo is not redrawn every tick.
  const tick = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
    const { frames, duration } = timeline
    const total = elapsed()
    const pass = Math.floor(total / duration) + 1
    const local = total - (pass - 1) * duration
    const index = frameAt(frames, local)
    setPos((p) => (p && p.pass === pass && p.index === index ? p : { pass, index }))
    if (clockRef.current.startedAt !== null) {
      const next = index + 1 < frames.length ? frames[index + 1].at : duration
      timer.current = setTimeout(tick, Math.max(0, next - local) + 1)
    }
  }, [timeline, elapsed])

  useEffect(() => {
    // Not playing means showing the poster. That covers three cases with one
    // rule: scrolled away, never asked to play, and reduced motion. It also
    // stops a hovered-then-left card from freezing on a half-typed word.
    clockRef.current = { base: 0, startedAt: enabled && autoplay ? performance.now() : null }
    setPlaying(enabled && autoplay)
    if (!enabled) { setPos(null); return }
    tick()
    return () => { if (timer.current) clearTimeout(timer.current); timer.current = null }
    // `autoplay` only matters at the start; flipping it later is `play`/`pause`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, tick])

  const clock = useMemo<DemoClock>(() => ({
    duration: timeline.duration,
    playing,
    time: () => elapsed() % timeline.duration,
    play: () => {
      if (clockRef.current.startedAt !== null) return
      clockRef.current.startedAt = performance.now()
      setPlaying(true)
      tick()
    },
    pause: () => {
      clockRef.current = { base: elapsed(), startedAt: null }
      setPlaying(false)
      tick()
    },
    seek: (ms: number) => {
      const pass = Math.floor(elapsed() / timeline.duration)
      const at = Math.min(Math.max(ms, 0), timeline.duration - 1)
      clockRef.current = {
        base: pass * timeline.duration + at,
        startedAt: clockRef.current.startedAt === null ? null : performance.now(),
      }
      tick()
    },
  }), [timeline, playing, elapsed, tick])

  const state = useMemo(() => {
    if (!pos) return poster
    const frame = timeline.frames[pos.index].state
    // Every pass keeps the cursor: the pointer is continuous for as long as
    // the demo is playing, so a later pass starts where the last one left it.
    // It resets to `poster`, not to a blank `EMPTY` — a script picks up from
    // wherever its own `restState` says it starts (screen included).
    const cursor = frame.cursor ?? (pos.pass > 1 ? timeline.endCursor : null)
    return { ...frame, cursor, run: pos.pass }
  }, [pos, poster, timeline])
  return { state, clock }
}
