'use client'

import { useEffect, useRef, useState } from 'react'
import { DemoFrame, type DemoProps } from '@/components/demos/demo-frame'
import { C, TYPEFACE } from '@/components/demos/edrone-tokens'
import {
  AudienceScreen, DashboardScreen, DesignScreen, DetailsScreen, NlRoot, nlMetrics,
  ResultsDrawer, ScheduledToast, TemplateScreen,
} from '@/components/demos/newsletter-ui'
import {
  MAudienceScreen, MDashboardScreen, MDesignScreen, MDetailsScreen, MResultsDrawer, MScheduledToast,
  MTemplateScreen,
} from '@/components/demos/newsletter-mobile'
import type { DemoState, Step } from '@/components/demos/use-demo-script'

/**
 * The four Solution demos of the newsletters case study, one per paragraph.
 * Each ends where the next one starts, so read in order they are one flow:
 * template and design, audience, details and scheduling, then the dashboard
 * and the results of the newsletter that went out.
 */

const Frame = ({ script, rest, hold = false, props, children }: {
  script: Step[]
  rest: Partial<DemoState>
  hold?: boolean
  props: DemoProps
  /** Gets the state and whether the stage is the phone one. */
  children: (state: DemoState, phone: boolean) => React.ReactNode
}) => (
  <DemoFrame script={script} restState={rest} metrics={nlMetrics} holdLastFrame={hold} ink={C.ink} typeface={TYPEFACE} {...props}>
    {(state, m) => <NlRoot>{children(state, m.mobile)}</NlRoot>}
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
function Screen({ k, children }: { k: number; children: React.ReactNode }) {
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

// ─── 1. Template and design ──────────────────────────────────────────────────

/** Opens on another template picked, so choosing the sale one changes the
 *  preview next to it, then goes on to the products block in the builder. */
const DESIGN_SCRIPT: Step[] = [
  { kind: 'wait', ms: 900 },
  { kind: 'click', target: 'tpl0' },
  { kind: 'set', field: 'tpl', text: '0' },
  { kind: 'wait', ms: 1300 },
  { kind: 'click', target: 'primary' },
  { kind: 'screen', index: 1 },
  { kind: 'wait', ms: 700 },
  { kind: 'move', target: 'productsBlock' },
  { kind: 'wait', ms: 900 },
  { kind: 'click', target: 'srcHistory' },
  { kind: 'set', field: 'src', text: 'history' },
  { kind: 'wait', ms: 1800 },
]
const DESIGN_REST: Partial<DemoState> = { screen: 0, values: { tpl: '1' } }

export function NewsletterDesignDemo(props: DemoProps) {
  return (
    <Frame script={DESIGN_SCRIPT} rest={DESIGN_REST} props={props}>
      {(s, phone) => {
        const picked = Number(s.values.tpl ?? 1)
        const fromHistory = s.values.src === 'history'
        if (s.screen === 0) {
          return <Screen k={0}>{phone ? <MTemplateScreen state={s} picked={picked} /> : <TemplateScreen state={s} picked={picked} />}</Screen>
        }
        return <Screen k={1}>{phone ? <MDesignScreen state={s} fromHistory={fromHistory} /> : <DesignScreen state={s} fromHistory={fromHistory} />}</Screen>
      }}
    </Frame>
  )
}

// ─── 2. Audience ─────────────────────────────────────────────────────────────

const AUDIENCE_SCRIPT: Step[] = [
  { kind: 'wait', ms: 900 },
  { kind: 'move', target: 'engaged' },
  { kind: 'wait', ms: 1100 },
  // On by default: off shows what it adds, back on is where it stays.
  { kind: 'click', target: 'engage' },
  { kind: 'set', field: 'engage', text: '0' },
  { kind: 'wait', ms: 1300 },
  { kind: 'click', target: 'engage' },
  { kind: 'set', field: 'engage', text: '1' },
  { kind: 'wait', ms: 1800 },
]
const AUDIENCE_REST: Partial<DemoState> = { screen: 0, values: { engage: '1' } }

export function NewsletterAudienceDemo(props: DemoProps) {
  return (
    <Frame script={AUDIENCE_SCRIPT} rest={AUDIENCE_REST} props={props}>
      {(s, phone) => {
        const Audience = phone ? MAudienceScreen : AudienceScreen
        return <Audience state={s} engage={s.values.engage !== '0'} />
      }}
    </Frame>
  )
}

// ─── 3. Details and scheduling ───────────────────────────────────────────────

/** Reads every block down the recap, then schedules, and lands on the list
 *  with the undo counting down. */
const DETAILS_SCRIPT: Step[] = [
  { kind: 'wait', ms: 800 },
  ...(['dSender', 'dSubject', 'dWhen', 'dAudience'].flatMap((b): Step[] => [
    { kind: 'move', target: b },
    { kind: 'set', field: 'look', text: b },
    { kind: 'wait', ms: b === 'dSubject' ? 1100 : 650 },
  ])),
  { kind: 'set', field: 'look', text: '' },
  { kind: 'click', target: 'primary' },
  { kind: 'screen', index: 1 },
  ...[7, 6, 5, 4].flatMap((n): Step[] => [
    { kind: 'wait', ms: 1000 },
    { kind: 'set', field: 'cd', text: String(n) },
  ]),
  { kind: 'wait', ms: 600 },
]
const DETAILS_REST: Partial<DemoState> = { screen: 0 }

export function NewsletterDetailsDemo(props: DemoProps) {
  return (
    <Frame script={DETAILS_SCRIPT} rest={DETAILS_REST} hold props={props}>
      {(s, phone) => {
        if (s.screen === 0) {
          const Details = phone ? MDetailsScreen : DetailsScreen
          return <Screen k={0}><Details state={s} looking={s.values.look || null} /></Screen>
        }
        const Dashboard = phone ? MDashboardScreen : DashboardScreen
        const Toast = phone ? MScheduledToast : ScheduledToast
        return (
          <Screen k={1}>
            <Dashboard state={s} scheduled />
            <Toast seconds={Number(s.values.cd ?? 8)} />
          </Screen>
        )
      }}
    </Frame>
  )
}

// ─── 4. Dashboard and results ────────────────────────────────────────────────

const RESULTS_SCRIPT: Step[] = [
  { kind: 'wait', ms: 1000 },
  { kind: 'click', target: 'card0' },
  { kind: 'screen', index: 1 },
  { kind: 'wait', ms: 3600 },
  { kind: 'click', target: 'scrim' },
  { kind: 'screen', index: 0 },
  { kind: 'wait', ms: 900 },
]
const RESULTS_REST: Partial<DemoState> = { screen: 0 }

export function NewsletterResultsDemo(props: DemoProps) {
  return (
    <Frame script={RESULTS_SCRIPT} rest={RESULTS_REST} props={props}>
      {(s, phone) => phone
        ? (
          <>
            <MDashboardScreen state={s} />
            <MResultsDrawer open={s.screen === 1} state={s} />
          </>
        )
        : (
          <>
            <DashboardScreen state={s} />
            <ResultsDrawer open={s.screen === 1} state={s} />
          </>
        )}
    </Frame>
  )
}

// ─── The whole flow, for the cover and the home card ─────────────────────────

/**
 * The four demos above played end to end, at a quicker pace: one loop from
 * picking a template to the results of the newsletter that went out. The
 * scheduled list fades into the same list days later, once it has earned.
 */
const FLOW_SCRIPT: Step[] = [
  { kind: 'wait', ms: 700 },
  { kind: 'click', target: 'tpl0' },
  { kind: 'set', field: 'tpl', text: '0' },
  { kind: 'wait', ms: 900 },
  { kind: 'click', target: 'primary' },
  { kind: 'screen', index: 1 },
  { kind: 'wait', ms: 500 },
  { kind: 'click', target: 'srcHistory' },
  { kind: 'set', field: 'src', text: 'history' },
  { kind: 'wait', ms: 1000 },
  { kind: 'click', target: 'primary' },
  { kind: 'screen', index: 2 },
  { kind: 'wait', ms: 600 },
  { kind: 'click', target: 'engage' },
  { kind: 'set', field: 'engage', text: '0' },
  { kind: 'wait', ms: 800 },
  { kind: 'click', target: 'engage' },
  { kind: 'set', field: 'engage', text: '1' },
  { kind: 'wait', ms: 900 },
  { kind: 'click', target: 'primary' },
  { kind: 'screen', index: 3 },
  { kind: 'wait', ms: 400 },
  ...(['dSubject', 'dWhen'].flatMap((b): Step[] => [
    { kind: 'move', target: b },
    { kind: 'set', field: 'look', text: b },
    { kind: 'wait', ms: 700 },
  ])),
  { kind: 'set', field: 'look', text: '' },
  { kind: 'click', target: 'primary' },
  { kind: 'screen', index: 4 },
  { kind: 'wait', ms: 1000 },
  { kind: 'set', field: 'cd', text: '7' },
  { kind: 'wait', ms: 1000 },
  { kind: 'set', field: 'cd', text: '6' },
  { kind: 'wait', ms: 700 },
  { kind: 'screen', index: 5 },
  { kind: 'wait', ms: 800 },
  { kind: 'click', target: 'card0' },
  { kind: 'screen', index: 6 },
  { kind: 'wait', ms: 3000 },
  { kind: 'click', target: 'scrim' },
  { kind: 'screen', index: 5 },
  { kind: 'wait', ms: 900 },
]
const FLOW_REST: Partial<DemoState> = { screen: 0, values: { tpl: '1', engage: '1' } }

export function NewsletterFlowDemo(props: DemoProps) {
  return (
    <Frame script={FLOW_SCRIPT} rest={FLOW_REST} props={props}>
      {(s, phone) => {
        const picked = Number(s.values.tpl ?? 1)
        switch (s.screen) {
          case 0:
            return <Screen k={0}>{phone ? <MTemplateScreen state={s} picked={picked} /> : <TemplateScreen state={s} picked={picked} />}</Screen>
          case 1: {
            const Design = phone ? MDesignScreen : DesignScreen
            return <Screen k={1}><Design state={s} fromHistory={s.values.src === 'history'} /></Screen>
          }
          case 2: {
            const Audience = phone ? MAudienceScreen : AudienceScreen
            return <Screen k={2}><Audience state={s} engage={s.values.engage !== '0'} /></Screen>
          }
          case 3: {
            const Details = phone ? MDetailsScreen : DetailsScreen
            return <Screen k={3}><Details state={s} looking={s.values.look || null} /></Screen>
          }
          case 4: {
            const Dashboard = phone ? MDashboardScreen : DashboardScreen
            const Toast = phone ? MScheduledToast : ScheduledToast
            return <Screen k={4}><Dashboard state={s} scheduled /><Toast seconds={Number(s.values.cd ?? 8)} /></Screen>
          }
          default: {
            // 5 and 6 share one mounted list, so the drawer slides over it
            // rather than the whole screen fading.
            const Dashboard = phone ? MDashboardScreen : DashboardScreen
            const Drawer = phone ? MResultsDrawer : ResultsDrawer
            return <Screen k={5}><Dashboard state={s} /><Drawer open={s.screen === 6} state={s} /></Screen>
          }
        }
      }}
    </Frame>
  )
}
