'use client'

import type { DemoProps } from '@/components/demos/demo-frame'
import { DsFrame, DsScreen } from '@/components/demos/ds/core'
import {
  AppChrome, AudienceScreen, DashboardScreen, DesignScreen, DetailsScreen,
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

const Frame = DsFrame
const Screen = DsScreen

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
  { kind: 'click', target: 'productsBlock' },
  { kind: 'set', field: 'block', text: '1' },
  { kind: 'wait', ms: 1100 },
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
        const selected = s.values.block === '1'
        if (s.screen === 0) {
          return <Screen k={0}>{phone ? <MTemplateScreen state={s} picked={picked} /> : <AppChrome><TemplateScreen state={s} picked={picked} /></AppChrome>}</Screen>
        }
        return <Screen k={1}>{phone ? <MDesignScreen state={s} fromHistory={fromHistory} selected={selected} /> : <DesignScreen state={s} fromHistory={fromHistory} selected={selected} />}</Screen>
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
        const engage = s.values.engage !== '0'
        return phone ? <MAudienceScreen state={s} engage={engage} /> : <AppChrome><AudienceScreen state={s} engage={engage} /></AppChrome>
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
  // Off the button it pressed, which is "New newsletter" on the dashboard.
  { kind: 'move', target: 'card0' },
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
          const looking = s.values.look || null
          return <Screen k={0}>{phone ? <MDetailsScreen state={s} looking={looking} /> : <AppChrome><DetailsScreen state={s} looking={looking} /></AppChrome>}</Screen>
        }
        const seconds = Number(s.values.cd ?? 8)
        return (
          <Screen k={1}>
            {phone
              ? <><MDashboardScreen state={s} scheduled /><MScheduledToast seconds={seconds} /></>
              : <AppChrome><DashboardScreen state={s} scheduled /><ScheduledToast seconds={seconds} /></AppChrome>}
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
          <AppChrome overlay={<ResultsDrawer open={s.screen === 1} state={s} />}>
            <DashboardScreen state={s} />
          </AppChrome>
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
  { kind: 'wait', ms: 400 },
  { kind: 'click', target: 'productsBlock' },
  { kind: 'set', field: 'block', text: '1' },
  { kind: 'wait', ms: 600 },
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
  { kind: 'move', target: 'card0' },
  { kind: 'wait', ms: 520 },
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
            return <Screen k={0}>{phone ? <MTemplateScreen state={s} picked={picked} /> : <AppChrome><TemplateScreen state={s} picked={picked} /></AppChrome>}</Screen>
          case 1: {
            const Design = phone ? MDesignScreen : DesignScreen
            return <Screen k={1}><Design state={s} fromHistory={s.values.src === 'history'} selected={s.values.block === '1'} /></Screen>
          }
          case 2: {
            const engage = s.values.engage !== '0'
            return <Screen k={2}>{phone ? <MAudienceScreen state={s} engage={engage} /> : <AppChrome><AudienceScreen state={s} engage={engage} /></AppChrome>}</Screen>
          }
          case 3: {
            const looking = s.values.look || null
            return <Screen k={3}>{phone ? <MDetailsScreen state={s} looking={looking} /> : <AppChrome><DetailsScreen state={s} looking={looking} /></AppChrome>}</Screen>
          }
          case 4: {
            const seconds = Number(s.values.cd ?? 8)
            return (
              <Screen k={4}>
                {phone
                  ? <><MDashboardScreen state={s} scheduled /><MScheduledToast seconds={seconds} /></>
                  : <AppChrome><DashboardScreen state={s} scheduled /><ScheduledToast seconds={seconds} /></AppChrome>}
              </Screen>
            )
          }
          default: {
            // 5 and 6 share one mounted list, so the drawer slides over it
            // rather than the whole screen fading.
            const open = s.screen === 6
            return (
              <Screen k={5}>
                {phone
                  ? <><MDashboardScreen state={s} /><MResultsDrawer open={open} state={s} /></>
                  : <AppChrome overlay={<ResultsDrawer open={open} state={s} />}><DashboardScreen state={s} /></AppChrome>}
              </Screen>
            )
          }
        }
      }}
    </Frame>
  )
}
