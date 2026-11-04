'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { Chip, count, Drawer, Icon, IconSquare, Kpi, Page, PageHead, Button, Status, T, type Tone as ChipTone } from '@/components/demos/ds/core'
import { Mail } from '@/components/demos/ds/mail'
import { C } from '@/components/demos/edrone-tokens'
import type { DemoState } from '@/components/demos/use-demo-script'

/**
 * Contacts activation, on the demo design system: four results tiles, then the
 * two sequences that run on their own. Each identification card opens its
 * email in a preview drawer, which reads itself down while the cursor rests
 * on it.
 *
 * Desktop and phone layouts share every target name, so one script drives both.
 */

// ─── Data ────────────────────────────────────────────────────────────────────

export const TILES = [
  { label: 'Identification', value: '16.7 %', delta: '9%' },
  { label: 'Reactivation', value: '88.4 %', delta: '14%' },
  { label: 'Revenue from activated contacts', value: `${count(21773)}.63 zł`, delta: '4%' },
  { label: 'Savings from reactivation', value: '50.00 zł', delta: '10%' },
]

type Tone = 'mint' | 'blue' | 'amber' | 'orange' | 'red'

/** Sent is the one status, styled as the newsletter list styles it: solid
 *  green. Everything else on a step is a delay ("In 27 days", "After 30
 *  days") and takes its sequence's light tone, green for Identification. */
const SENT = { tone: 'green' as const, icon: 'send' }
const statusOf = (s: string) => (s === 'Sent' ? SENT : null)

interface Step { eyebrow: string; subject: string; status: string; tone: Tone; icon: string }

export const IDENTIFICATION: Step[] = [
  { eyebrow: 'Email 1', subject: 'Safe shopping, how we protect your data', status: 'Sent', tone: 'mint', icon: 'check' },
  { eyebrow: 'Email 2', subject: 'How we keep your account safe', status: 'In 27 days', tone: 'mint', icon: 'mail' },
  { eyebrow: 'Email 3', subject: 'A short note about your privacy', status: 'In 57 days', tone: 'mint', icon: 'mail' },
  { eyebrow: 'Email 4', subject: 'What we store, and what we never do', status: 'In 87 days', tone: 'mint', icon: 'mail' },
  { eyebrow: 'Email 5', subject: 'Two minutes on our privacy policy', status: 'In 117 days', tone: 'mint', icon: 'mail' },
]

/**
 * The same screen on an account minutes old, as the freemium walkthrough shows
 * it: nothing earned yet, and the whole sequence still ahead, the first send
 * three days out and every one after it thirty days behind the last.
 */
const FRESH_TILES = TILES.map((t, i) => ({ ...t, value: i < 2 ? '0.0 %' : '0.00 zł', delta: '0%' }))
const FRESH_IDENTIFICATION: Step[] = IDENTIFICATION.map((step, i) => ({ ...step, status: `In ${3 + i * 30} days`, tone: 'mint' as Tone, icon: 'mail' }))

const REACTIVATION: Step[] = [
  { eyebrow: 'Re-engagement', subject: 'We miss you!', status: 'After 30 days', tone: 'amber', icon: 'mail' },
  { eyebrow: 'Re-engagement', subject: 'We miss you!', status: 'After 35 days', tone: 'amber', icon: 'mail' },
  { eyebrow: 'Reactivation', subject: 'Special offer inside', status: 'After 40 days', tone: 'orange', icon: 'mail' },
  { eyebrow: 'Reactivation', subject: 'Special offer inside', status: 'After 50 days', tone: 'orange', icon: 'mail' },
  { eyebrow: 'Sunset', subject: 'Special offer inside', status: 'After 60 days', tone: 'red', icon: 'mail' },
]

/** The icon square's colours, which are the chip's at full strength. */
const TONE: Record<Tone, { bg: string; fg: string }> = {
  mint: { bg: C.mint, fg: C.mintInk },
  blue: { bg: C.blue, fg: C.blueInk },
  amber: { bg: C.amber, fg: C.amberInk },
  orange: { bg: C.orange, fg: C.orangeInk },
  red: { bg: C.red, fg: C.redInk },
}

/** One email of the identification sequence, as the preview drawer shows it. */
export interface Email {
  subject: string
  preheader: string
  when: string
  due: string
  hero: string[]
  heading: string
  body: string
}

// ─── Pieces ──────────────────────────────────────────────────────────────────

function StepCard({ step, name, state, row = false }: { step: Step; name: string; state: DemoState; row?: boolean }) {
  const tone = TONE[step.tone]
  const square = <IconSquare icon={step.icon} bg={tone.bg} fg={tone.fg} />
  const kind = statusOf(step.status)
  const status = <Chip tone={kind?.tone ?? (step.tone as ChipTone)} icon={kind?.icon}>{step.status}</Chip>
  if (row) {
    return (
      <T name={name} state={state} aim="0.07,0.5" className="card row" style={{ gap: 12, padding: '10px 12px' }}>
        {square}
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12, color: 'var(--n-body)' }}>{step.eyebrow}</div>
          <div style={{ fontSize: 14, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{step.subject}</div>
        </div>
        {status}
      </T>
    )
  }
  return (
    <T name={name} state={state} aim="0.72,0.2" className="card" style={{ flex: 1, minWidth: 0, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {square}
      <div>
        <div style={{ fontSize: 12, color: 'var(--n-body)' }}>{step.eyebrow}</div>
        <div style={{ fontSize: 15, fontWeight: 500, lineHeight: '20px', marginTop: 2 }}>{step.subject}</div>
      </div>
      <div style={{ marginTop: 'auto' }}>{status}</div>
    </T>
  )
}

const Rule = ({ vertical = false }: { vertical?: boolean }) =>
  vertical
    ? <div style={{ width: 2, height: 8, background: 'var(--n-border)', marginLeft: 27 }} />
    : <div style={{ width: 16, height: 2, background: 'var(--n-border)', flex: 'none' }} />

function Panel({ title, body, children, phone }: { title: string; body?: string; children: React.ReactNode; phone?: boolean }) {
  return (
    <div className="panel" style={phone ? { padding: 12 } : undefined}>
      <div className="head" style={{ alignItems: 'flex-start' }}>
        <div>
          <div className="row" style={{ gap: 10 }}>
            <span className="sect" style={{ margin: 0, fontSize: phone ? 17 : 20 }}>{title}</span>
            <Status label="Active" icon="play" />
          </div>
          {body && <div className="hint" style={{ fontSize: 14, marginTop: 6 }}>{body}</div>}
        </div>
        {!phone && <Button icon="chart-line">Report</Button>}
      </div>
      <div className="well" style={phone ? { marginTop: 12, padding: 10 } : undefined}>{children}</div>
    </div>
  )
}

/** Widths of the trigger and end columns of a sequence, in stage px. */
const FLOW_ENDS = [196, 150] as const

/** One sequence on a line: trigger, the emails, what happens at the end. */
function Flow({ trigger, steps, prefix, end, state }: {
  trigger: React.ReactNode
  steps: Step[]
  prefix: string
  end: React.ReactNode
  state: DemoState
}) {
  // The chips at either end sit in fixed columns, wide enough for the longest
  // of them, so the cards of every sequence on the page line up; cards in a
  // sequence stretch to the tallest one, while the rules joining them stay on
  // the centre line.
  return (
    <div className="row" style={{ alignItems: 'stretch' }}>
      <div className="row" style={{ flex: 'none', width: FLOW_ENDS[0] }}>{trigger}</div>
      <div className="row"><Rule /></div>
      {steps.map((step, i) => (
        <div key={i} className="row" style={{ flex: 1, minWidth: 0, alignItems: 'stretch' }}>
          <StepCard step={step} name={`${prefix}${i + 1}`} state={state} />
          {i < steps.length - 1 && <div className="row"><Rule /></div>}
        </div>
      ))}
      <div className="row"><Rule /></div>
      <div className="row" style={{ flex: 'none', width: FLOW_ENDS[1] }}>{end}</div>
    </div>
  )
}

// ─── Desktop ─────────────────────────────────────────────────────────────────

export function ContactsScreen({ state, fresh = false }: { state: DemoState; fresh?: boolean }) {
  const tiles = fresh ? FRESH_TILES : TILES
  const steps = fresh ? FRESH_IDENTIFICATION : IDENTIFICATION
  return (
    <Page phone={false}>
      <PageHead title="Contacts activation" phone={false}><Button icon="settings">Settings</Button></PageHead>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginTop: 24 }}>
        {tiles.map((t) => <Kpi key={t.label} {...t} note="last 30 days" />)}
      </div>
      <div className="sect" style={{ marginTop: 32 }}>Sequences</div>
      <Panel title="Identification" body="Sends 7 different emails to bring back contacts the store cannot reach yet, with no marketing in them.">
        <Flow
          trigger={<Chip icon="user-x">No interaction for 30 days</Chip>}
          steps={steps} prefix="card" state={state}
          end={<Chip tone="mint" icon="repeat">Repeat sequence</Chip>}
        />
      </Panel>
      {!fresh && (
        <div style={{ marginTop: 16 }}>
          <Panel title="Reactivation" body="Activates when a contact has not opened an email or visited the site for 60 days.">
            <Flow
              trigger={<Chip icon="user-x">Inactive for 60 days</Chip>}
              steps={REACTIVATION} prefix="r" state={state}
              end={<Chip tone="red" icon="archive">Contact archived</Chip>}
            />
          </Panel>
        </div>
      )}
    </Page>
  )
}

// ─── Phone ───────────────────────────────────────────────────────────────────

export function MContactsScreen({ state, fresh = false }: { state: DemoState; fresh?: boolean }) {
  const tiles = fresh ? FRESH_TILES : TILES
  const steps = fresh ? FRESH_IDENTIFICATION : IDENTIFICATION
  return (
    <Page phone>
      <PageHead title="Contacts activation" phone />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
        {tiles.map((t) => <Kpi key={t.label} {...t} sm />)}
      </div>
      <div className="sect" style={{ fontSize: 18, marginTop: 16, marginBottom: 8 }}>Sequences</div>
      <Panel title="Identification" phone>
        <Chip icon="user-x">No interaction for 30 days</Chip>
        <Rule vertical />
        {steps.map((step, i) => (
          <div key={i}>
            <StepCard step={step} name={`card${i + 1}`} state={state} row />
            <Rule vertical />
          </div>
        ))}
        <Chip tone="mint" icon="repeat">Repeat sequence</Chip>
      </Panel>
    </Page>
  )
}

// ─── The preview drawer ──────────────────────────────────────────────────────

const Row = ({ label, children, phone }: { label: string; children: React.ReactNode; phone?: boolean }) => (
  <div className="row" style={{ gap: 12, padding: phone ? '8px 0' : '10px 0', borderTop: '1px solid #EFEFEF', alignItems: 'flex-start', fontSize: phone ? 13 : 15 }}>
    <span style={{ width: phone ? 58 : 80, flex: 'none', color: 'var(--n-body)' }}>{label}</span>
    <div style={{ minWidth: 0, flex: 1 }}>{children}</div>
  </div>
)

/**
 * The newsletter preview: what goes out, who sends it and when, then the email
 * itself, which scrolls under the cursor while it rests there, by exactly as
 * much of it as is out of view. An email that fits does not move.
 */
export function PreviewDrawer({ open, email, state, scrolling, phone = false }: {
  open: boolean
  email: Email
  state: DemoState
  scrolling: boolean
  phone?: boolean
}) {
  const side = phone ? 16 : 28
  const boxRef = useRef<HTMLDivElement>(null)
  const mailRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(0)
  // Layout sizes, not screen ones: the stage's scale is a transform, so
  // offsetHeight is already in stage pixels.
  useLayoutEffect(() => {
    const box = boxRef.current, mail = mailRef.current
    if (!box || !mail) return
    setHidden(Math.max(0, mail.offsetHeight + 32 - box.clientHeight))
  }, [phone, email, open])
  return (
    <Drawer
      open={open} phone={phone} state={state} close="awayFromDrawer" closeAim="0.4,0.94"
      head={<div style={{ fontSize: phone ? 18 : 22, fontWeight: 500 }}>Newsletter preview</div>}
      style={{ paddingBottom: 0 }}
    >
      <div style={{ marginTop: 12 }}>
        <Row label="Subject" phone={phone}>
          <div style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>🔒 {email.subject}</div>
          <div style={{ color: 'var(--n-body)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{email.preheader}</div>
        </Row>
        <Row label="Sender" phone={phone}>
          <span style={{ fontWeight: 500 }}>Karol from ANIA KRUK</span> <span className="gb">hello@aniakruk.pl</span>
        </Row>
        <Row label="When" phone={phone}>
          {email.when} <Chip tone={statusOf(email.due)?.tone ?? 'mint'} icon={statusOf(email.due)?.icon} style={{ marginLeft: 6 }}>{email.due}</Chip>
        </Row>
      </div>
      {/* The room the email has, down to the drawer's foot. The grey well
          inside it is only as tall as the email, so a short one does not
          leave an empty block under it. */}
      <div ref={boxRef} style={{ position: 'absolute', left: side, right: side, top: phone ? 214 : 224, bottom: side }}>
        <T name="emailBody" state={state} style={{ maxHeight: '100%', background: '#F6F6F6', borderRadius: 3, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '16px 0' }}>
          <div ref={mailRef} style={{ transform: scrolling && hidden ? `translateY(${-hidden}px)` : 'none', transition: scrolling ? 'transform 2200ms cubic-bezier(.45,0,.25,1)' : 'transform 500ms ease' }}>
            <Mail
              w={phone ? 326 : 528}
              products={false}
              hero={{ img: 'restore.jpg', pos: '40% 50%', t: email.hero, copy: [email.heading, email.body, 'READ MORE'] }}
            />
          </div>
        </T>
      </div>
    </Drawer>
  )
}
