'use client'

import { useEffect, useRef, useState } from 'react'
import { useTarget } from '@/components/demos/demo-cursor'
import { DemoFrame, type DemoProps, type MetricsFor, type StageMetrics } from '@/components/demos/demo-frame'
import { C, TYPEFACE } from '@/components/demos/edrone-tokens'
import { DS_CSS, DS_ICONS } from '@/components/demos/ds/styles'
import type { DemoState, Step } from '@/components/demos/use-demo-script'

/**
 * The demo design system: what every coded demo on the site is built from.
 *
 * - Stage presets, so every demo has the same shape: the app window at about
 *   3:2 on a desktop, a 390 × 858 phone below the breakpoint.
 * - `DsFrame`, which wires a script to a stage and the scoped stylesheet.
 * - `DsScreen`, the cross-fade between the screens of a script.
 * - `AppWindow`, the edrone top bar and icon rail around a screen.
 * - Primitives: `Icon`, `T` (a cursor target), `Mark` (the store's logo),
 *   `Ok`, `Up`, `Toggle`, and `count` for numbers.
 *
 * Classes for buttons, chips, tabs, fields, blocks, toast, drawer and scrim
 * live in ds/styles.ts. Everything is a `div`: nothing inside a demo may be
 * focusable.
 */

// ─── Stage presets ───────────────────────────────────────────────────────────

export const CHROME_TOP = 64
export const CHROME_RAIL = 60
export const CHROME_GAP = 12

/** The app's content box: about 3:2, so the UI sits large in the frame. */
export const CONTENT_W = 1520
export const CONTENT_H = 1035

/** The whole app window, chrome included. */
export const WINDOW_W = CONTENT_W + CHROME_RAIL + CHROME_GAP
export const WINDOW_H = CONTENT_H + CHROME_TOP + CHROME_GAP
export const DESKTOP_RATIO = WINDOW_W / WINDOW_H

export const DESKTOP: StageMetrics = { mobile: false, stageW: WINDOW_W, stageH: WINDOW_H }
export const PHONE: StageMetrics = { mobile: true, stageW: 390, stageH: 858 }
export const PHONE_RATIO = PHONE.stageW / PHONE.stageH

/**
 * The one layout picker every DS demo uses: the desktop layout everywhere,
 * a phone included, so every demo on the site is the same product. The phone
 * layout is only ever asked for, by the enlarged demo's Desktop / Mobile switch.
 */
export const dsMetrics: MetricsFor<StageMetrics> = (_hostWidth, variant) => (variant === 'phone' ? PHONE : DESKTOP)

// ─── Frame and screens ───────────────────────────────────────────────────────

/** The scoped stylesheet and its tokens, around every screen. */
export function DsRoot({ children }: { children: React.ReactNode }) {
  return (
    <div className="eds">
      {/* As raw HTML: as a text child React escapes the quotes on the server
          but not in the browser, and hydration fails on the mismatch. */}
      <style dangerouslySetInnerHTML={{ __html: DS_CSS }} />
      {children}
    </div>
  )
}

/** A script on a DS stage. `children` gets the state and whether the stage is
 *  the phone one. Pass module constants for `script` and `rest`. */
export const DsFrame = ({ script, rest, hold = false, props, children }: {
  script: Step[]
  rest: Partial<DemoState>
  hold?: boolean
  props: DemoProps
  children: (state: DemoState, phone: boolean) => React.ReactNode
}) => (
  <DemoFrame script={script} restState={rest} metrics={dsMetrics} holdLastFrame={hold} ink={C.ink} typeface={TYPEFACE} {...props}>
    {(state, m) => <DsRoot>{children(state, m.mobile)}</DsRoot>}
  </DemoFrame>
)

const FADE_MS = 420

/**
 * A screen that cross-fades into the next one when the script swaps it.
 *
 * The old screen stays mounted under the new one until the new one has faded
 * all the way in, so there is never a frame of white between them. Layers are
 * keyed by screen, which keeps the old one's instance (and its images) as it
 * moves from the top layer to the bottom one rather than remounting it.
 */
export function DsScreen({ k, children }: { k: number; children: React.ReactNode }) {
  const current = useRef<{ k: number; node: React.ReactNode }>({ k, node: children })
  const [leaving, setLeaving] = useState<{ k: number; node: React.ReactNode } | null>(null)

  if (current.current.k !== k) {
    setLeaving(current.current)
    current.current = { k, node: children }
  } else {
    current.current.node = children
  }

  useEffect(() => {
    if (!leaving) return
    const id = setTimeout(() => setLeaving(null), FADE_MS)
    return () => clearTimeout(id)
  }, [leaving])

  const layers = leaving && leaving.k !== k ? [leaving, { k, node: children }] : [{ k, node: children }]
  return (
    <>
      {layers.map((layer) => (
        <div key={layer.k} className={layer.k === k && leaving ? 'nl-in' : ''} style={{ position: 'absolute', inset: 0 }}>
          {layer.node}
        </div>
      ))}
    </>
  )
}

// ─── Primitives ──────────────────────────────────────────────────────────────

export function Icon({ n, style, className = '' }: { n: string; style?: React.CSSProperties; className?: string }) {
  return (
    <svg
      className={`lucide ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {DS_ICONS[n].map(([tag, attrs], i) => {
        const Tag = tag as 'path'
        return <Tag key={i} {...attrs} />
      })}
    </svg>
  )
}

/** A div the cursor can aim at, drawn pressed while the script holds it down. */
export function T({ name, state, className = '', style, aim, children }: {
  name: string
  state: DemoState
  className?: string
  style?: React.CSSProperties
  /** Where in the box the cursor points, "x,y" as fractions. Centre by default. */
  aim?: string
  children?: React.ReactNode
}) {
  const ref = useTarget(name)
  return (
    <div ref={ref} data-aim={aim} className={`tg ${className} ${state.pressed === name ? 'pr' : ''}`} style={style}>
      {children}
    </div>
  )
}

/** The store's logo, drawn in any colour from one mask. */
export const Mark = ({ w, h, color = '#1b1b1b' }: { w: number; h: number; color?: string }) => (
  <span className="ak" style={{ width: w, height: h, color }} />
)

/** A done check in a mint circle. */
export const Ok = () => <span className="okc"><Icon n="check" /></span>

/** A mint chip with an upward trend. */
export const Up = ({ v }: { v: string }) => <span className="chip mint"><Icon n="trending-up" />{v}</span>

export const Toggle = ({ on }: { on: boolean }) => <div className={`toggle ${on ? 'on' : ''}`} />

/** 155 110: a space between thousands, built by hand because `toLocaleString`
 *  picks a different space on the server than in the browser. */
export const count = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

// ─── App window ──────────────────────────────────────────────────────────────

const RAIL: [string, number, string?][] = [
  ['loader-circle', 18, '#006CFA'], ['radio', 58], ['message-square-text', 114], ['mail', 154],
  ['workflow', 194], ['app-window', 234], ['star', 274], ['calendar-heart', 314], ['users', 369], ['chart-pie', 410],
]

/**
 * The edrone window around a screen: search and notifications along the top,
 * the product's icon rail down the left, the store's logo at its foot. The
 * screen goes in the white card; `overlay` covers the whole window, chrome
 * included, which is where a drawer and its scrim belong. `active` is the rail
 * icon drawn dark, for the section the screen belongs to.
 */
export function AppWindow({ children, overlay, active = 'mail' }: {
  children: React.ReactNode
  overlay?: React.ReactNode
  active?: string
}) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--n-surface)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: CHROME_TOP }}>
        <Icon n="panel-left" style={{ position: 'absolute', left: 20, top: 22 }} />
        <div className="row" style={{ position: 'absolute', left: 68, top: 21, gap: 8, fontSize: 15 }}><Icon n="search" />Search</div>
        <div className="row" style={{ position: 'absolute', right: 24, top: 20, gap: 10, fontSize: 15 }}>
          <Icon n="bell" />Notifications
          <span style={{ background: 'var(--n-focus)', color: '#fff', fontSize: 12, borderRadius: 3, padding: '1px 6px' }}>8</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: CHROME_TOP, width: CHROME_RAIL }}>
        {RAIL.map(([n, top, color]) => (
          <Icon key={n} n={n} style={{ position: 'absolute', left: 20, top, color: n === active ? '#050505' : color ?? 'var(--n-body)' }} />
        ))}
      </div>
      <div style={{ position: 'absolute', left: 13, bottom: 20, width: 34, height: 34, borderRadius: 3, background: '#1b1b1b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Mark w={24} h={16} color="#fff" />
      </div>
      <div style={{ position: 'absolute', left: CHROME_RAIL, top: CHROME_TOP, right: CHROME_GAP, bottom: CHROME_GAP, background: '#fff', border: '1px solid var(--n-border)', overflow: 'hidden' }}>
        {children}
      </div>
      {overlay}
    </div>
  )
}

// ─── Components ──────────────────────────────────────────────────────────────
//
// Every demo builds its screens from these. One size per thing on each stage:
// a screen that needs something these do not have adds it here, not inline.

export type Tone = 'green' | 'mint' | 'white' | 'grey' | 'off' | 'blue' | 'focus' | 'violet' | 'amber' | 'orange' | 'red'

export const Chip = ({ tone = 'grey', icon, children, style }: {
  tone?: Tone
  icon?: string
  children: React.ReactNode
  style?: React.CSSProperties
}) => <span className={`chip ${tone}`} style={style}>{icon && <Icon n={icon} />}{children}</span>

/** A status with what it has earned welded to its side: Sent, Active. */
export const Status = ({ label, icon, value }: { label: string; icon: string; value?: string }) => (
  <span className="pair"><Chip tone="green" icon={icon}>{label}</Chip>{value && <Chip tone="white">{value}</Chip>}</span>
)

/** A screen's padding: 24px in the app window, 18 × 16 on a phone. */
export const Page = ({ phone, children }: { phone: boolean; children: React.ReactNode }) => (
  <div className={phone ? 'mpad' : 'pad'}>{children}</div>
)

/** The page title, and whatever the page puts beside it. */
export const PageHead = ({ title, phone, children }: { title: string; phone: boolean; children?: React.ReactNode }) => (
  <div className="head">
    {phone ? <div className="mh1">{title}</div> : <h1>{title}</h1>}
    {children && <div className="row" style={{ gap: 8 }}>{children}</div>}
  </div>
)

export const Button = ({ primary, icon, small, children, style }: {
  primary?: boolean
  icon?: string
  small?: boolean
  children: React.ReactNode
  style?: React.CSSProperties
}) => <div className={`btn ${primary ? 'primary' : ''} ${small ? 'sm' : ''}`} style={style}>{icon && <Icon n={icon} />}{children}</div>

/** Filter tabs with counts; the first is selected. `fill` spreads them across
 *  a phone's width. */
export const Tabs = ({ items, fill, style }: { items: [string, number][]; fill?: boolean; style?: React.CSSProperties }) => (
  <div className={`tabs ${fill ? 'fill' : ''}`} style={style}>
    {items.map(([label, n], i) => <div key={label} className={i === 0 ? 'on' : ''}>{label} <b>{n}</b></div>)}
  </div>
)

/** Grid or table, grid selected. Desktop only. */
export const ViewToggle = () => (
  <div className="tabs icons"><div className="on"><Icon n="layout-grid" /></div><div><Icon n="table" /></div></div>
)

/** A figure with its decimals muted: 16.7 % → 16 and a grey .7, then %. */
export const Num = ({ v }: { v: string }) => {
  const m = v.match(/^(.*?\d)(\.\d+)(.*)$/)
  return m ? <>{m[1]}<span>{m[2]}</span>{m[3]}</> : <>{v}</>
}

/** One metric: label, figure, trend. `line` sits it on white with a border
 *  instead of on the grey well, `sm` is the phone size. */
export const Kpi = ({ label, value, delta, note, sm, line, style }: {
  label: string
  value: string
  delta?: string
  note?: string
  sm?: boolean
  line?: boolean
  style?: React.CSSProperties
}) => (
  <div className={`kpi ${sm ? 'sm' : ''} ${line ? 'line' : ''}`} style={style}>
    <div className="k">{label}</div>
    <div className="v"><Num v={value} /></div>
    {delta && <div className="d"><Up v={delta} />{note}</div>}
  </div>
)

/** A rounded square holding one icon, in a tone. */
export const IconSquare = ({ icon, bg, fg }: { icon: string; bg: string; fg: string }) => (
  <span className="sq" style={{ background: bg, color: fg }}><Icon n={icon} /></span>
)

/**
 * A drawer over the whole window, with its scrim: a panel from the right on a
 * desktop, a sheet from the bottom on a phone. `close` names the cursor target
 * that dismisses it, the scrim beside the panel or, on a phone where none of
 * the scrim shows, the ×. `head` goes on the left of the × row.
 */
export function Drawer({ open, phone, state, close, closeAim, head, width = 640, style, children }: {
  open: boolean
  phone: boolean
  state: DemoState
  close: string
  /** Where on the scrim the pointer clicks to close, see `T`'s `aim`. */
  closeAim?: string
  head: React.ReactNode
  width?: number
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  return (
    <>
      {phone
        ? <div className="scrim" style={{ opacity: open ? 1 : 0 }} />
        : <T name={close} state={state} aim={closeAim} className="scrim" style={{ opacity: open ? 1 : 0, pointerEvents: 'none' }} />}
      <div
        className={`drawer ${phone ? 'sheet' : ''}`}
        style={{ ...(phone ? {} : { width }), transform: open ? 'none' : phone ? 'translateY(105%)' : 'translateX(110%)', ...style }}
      >
        {phone && <div className="grab" />}
        <div className="dhead">
          {head}
          {phone ? <T name={close} state={state} className="x"><Icon n="x" /></T> : <span className="x"><Icon n="x" /></span>}
        </div>
        {children}
      </div>
    </>
  )
}

/** An invisible spot for the pointer to rest on, clear of any copy, once the
 *  script has nothing left to point at. `x`/`y` are CSS lengths in the stage. */
export const Park = ({ name = 'park', x, y }: { name?: string; x: string; y: string }) => {
  const ref = useTarget(name)
  return <span ref={ref as React.Ref<HTMLSpanElement>} className="pointer-events-none absolute" style={{ left: x, top: y }} />
}
