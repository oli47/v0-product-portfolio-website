'use client'

import {
  BASE, CARDS, type Card, count, ENGAGE, Icon, IMG, EngagedHint, Mail, Ok, ResendOn, STEPS, T, TEMPLATES, Thumb, TOP, Up,
} from '@/components/demos/newsletter-ui'
import type { DemoState } from '@/components/demos/use-demo-script'

/**
 * The phone layouts of the newsletter screens, on the 390 × 858 stage.
 *
 * Re-laid out, not scaled: one column, the steps collapse into a counter with a
 * progress bar, every action moves to a bar along the bottom edge, the editor's
 * side panel becomes a sheet and the results drawer takes the whole screen.
 * Target names match the desktop screens, so one script drives both.
 */

const PAD = 16
const BAR_H = 68
const HEAD_H = 56

// ─── Shared chrome ───────────────────────────────────────────────────────────

function MHead({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: HEAD_H, padding: `0 ${PAD}px`, borderBottom: '1px solid var(--n-border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 10 }}>
      <Icon n="arrow-left" style={{ width: 20, height: 20, flex: 'none' }} />
      <div style={{ fontSize: 16, fontWeight: 500, whiteSpace: 'nowrap' }}>Winter sale is here</div>
      <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--n-body)', whiteSpace: 'nowrap' }}>
        <span style={{ color: 'var(--n-ink)' }}>{STEPS[step]}</span> · {step + 1}/4
      </span>
      {/* Progress along the header's bottom edge, in place of the step list. */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: -1, display: 'flex', gap: 2 }}>
        {STEPS.map((_, i) => (
          <div key={i} style={{ flex: 1, height: 3, background: i < step ? 'var(--n-mintMark)' : i === step ? 'var(--n-focus)' : 'transparent' }} />
        ))}
      </div>
    </div>
  )
}

function MBar({ step, state, primary = 'Continue', icon }: { step: number; state: DemoState; primary?: string; icon?: string }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: BAR_H, padding: `12px ${PAD}px`, borderTop: '1px solid var(--n-border)', background: '#fff', display: 'flex', gap: 8, zIndex: 4 }}>
      {step > 0 && (
        <T name="sendTest" state={state} className="btn" style={{ height: 44, width: 44, justifyContent: 'center', padding: 0 }}>
          <Icon n="send" />
        </T>
      )}
      <T name="primary" state={state} className="btn primary" style={{ height: 44, flex: 1, justifyContent: 'center' }}>
        {icon && <Icon n={icon} />}{primary}{!icon && <Icon n="arrow-right" />}
      </T>
    </div>
  )
}

/** The scrolling area between the header and the bottom bar. */
const Body = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: HEAD_H, bottom: BAR_H, padding: `18px ${PAD}px`, overflow: 'hidden', ...style }}>
    {children}
  </div>
)

const Title = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 14 }}>{children}</div>
)

// ─── 1. Template ─────────────────────────────────────────────────────────────

export function MTemplateScreen({ state, picked }: { state: DemoState; picked: number }) {
  return (
    <>
      <MHead step={0} />
      <Body>
        <Title>Choose a template</Title>
        <div className="tabs" style={{ display: 'flex', marginBottom: 14 }}>
          <div className="on" style={{ flex: 1, justifyContent: 'center', whiteSpace: 'nowrap', fontSize: 14, padding: '7px 4px', gap: 6 }}>Your brand <b>6</b></div>
          <div style={{ flex: 1, justifyContent: 'center', whiteSpace: 'nowrap', fontSize: 14, padding: '7px 4px', gap: 6 }}>Basic <b>12</b></div>
          <div style={{ flex: 1, justifyContent: 'center', whiteSpace: 'nowrap', fontSize: 14, padding: '7px 4px', gap: 6 }}>Seasonal <b>9</b></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {TEMPLATES.slice(0, 4).map((t, i) => (
            <T
              key={t.name}
              name={`tpl${i}`}
              state={state}
              style={{
                border: `1px solid ${i === picked ? 'var(--n-focus)' : 'var(--n-border)'}`,
                boxShadow: i === picked ? '0 0 0 3px #E0EEFF' : undefined,
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <div style={{ height: 187, overflow: 'hidden', background: '#fff' }}>
                <Thumb hero={t} h={150} font={22} logo={34} />
              </div>
              <div className="row" style={{ justifyContent: 'space-between', padding: '0 10px', borderTop: '1px solid var(--n-border)', fontSize: 14, height: 40 }}>
                {t.name}
                {i === picked && <span className="chip blue" style={{ padding: 3 }}><Icon n="check" /></span>}
              </div>
            </T>
          ))}
        </div>
      </Body>
      <MBar step={0} state={state} />
    </>
  )
}

// ─── 2. Design ───────────────────────────────────────────────────────────────

const SHEET_H = 274

export function MDesignScreen({ state, fromHistory }: { state: DemoState; fromHistory: boolean }) {
  return (
    <>
      <MHead step={1} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: HEAD_H, bottom: BAR_H + SHEET_H - 12, background: 'var(--n-surface)', overflow: 'hidden' }}>
        <T name="productsBlock" state={state} style={{ position: 'absolute', left: '50%', top: -200, transform: 'translateX(-50%)', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
          <Mail w={340} selected />
        </T>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: BAR_H, height: SHEET_H, background: '#fff', borderRadius: '12px 12px 0 0', boxShadow: '0 -6px 24px rgba(0,0,0,.10)', padding: `10px ${PAD}px 0`, zIndex: 3 }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: '#DADADA', margin: '0 auto 14px' }} />
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="chip blue"><Icon n="tag" />Block</span><span style={{ fontSize: 18, fontWeight: 500 }}>Products</span>
          </div>
          <Icon n="x" style={{ color: 'var(--n-body)' }} />
        </div>
        <div className="label" style={{ fontSize: 14 }}>Which products</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {([['srcPicked', 'hand', 'Picked by you', 'The same products for everyone', !fromHistory],
             ['srcHistory', 'eye', 'From browsing history', 'Last viewed, or your bestsellers', fromHistory]] as const).map(([name, icon, label, hint, on]) => (
            <T key={name} name={name} state={state} className={`opt ${on ? 'on' : ''}`} style={{ margin: 0, padding: '12px 14px', alignItems: 'center', gap: 12 }}>
              <Icon n={icon} style={{ color: on ? 'var(--n-focus)' : 'var(--n-body)', flex: 'none' }} />
              <div>
                <div className="t" style={{ fontSize: 15, color: on ? 'var(--n-focus)' : undefined }}>{label}</div>
                <div className="d" style={{ fontSize: 13, marginTop: 1 }}>{hint}</div>
              </div>
            </T>
          ))}
        </div>
      </div>
      <MBar step={1} state={state} />
    </>
  )
}

// ─── 3. Audience ─────────────────────────────────────────────────────────────

export function MAudienceScreen({ state, engage }: { state: DemoState; engage: boolean }) {
  const opt = { alignItems: 'center', padding: '12px 14px', gap: 12 } as const
  return (
    <>
      <MHead step={2} />
      <Body>
        <Title>Who gets it</Title>
        <div className="segtabs">
          <div className="on" style={{ fontSize: 14 }}><Icon n="users" />All</div>
          <div style={{ fontSize: 14 }}><Icon n="filter" />Segment</div>
          <div style={{ fontSize: 14 }}><Icon n="file-up" />Import</div>
        </div>
        <div className="aud" style={{ padding: 16, marginTop: 12 }}>
          <div className="label" style={{ color: 'var(--n-body)', fontSize: 14 }}>Send to</div>
          <div className="row" style={{ gap: 8, fontSize: 15 }}>
            <T name="engaged" state={state} className="sel2" style={{ fontSize: 15, height: 40, padding: '0 10px' }}>
              <Icon n="zap" style={{ color: '#24A850', fill: '#24A850' }} />Engaged
            </T>
            and
            <span className="sel2" style={{ fontSize: 15, height: 40, padding: '0 10px' }}>
              <span style={{ width: 9, height: 9, borderRadius: 5, background: '#24A850' }} />Subscribed
            </span>
          </div>
          <EngagedHint compact />
          <div style={{ borderTop: '1px solid #EFEFEF', margin: '16px 0 14px' }} />
          <div className="big" style={{ fontSize: 34 }}>{count(BASE + (engage ? ENGAGE : 0))}</div>
          <div style={{ fontSize: 14, color: 'var(--n-body)', marginTop: 4 }}>contacts</div>
        </div>
        <T name="engage" state={state} className="opt" style={{ ...opt, marginTop: 12 }}>
          <div className={`toggle ${engage ? 'on' : ''}`} />
          <div style={{ flex: 1 }}>
            <div className="row" style={{ gap: 8 }}>
              <div className="t" style={{ fontSize: 15 }}>Smart re-engage</div>
              {engage && <span className="chip mint cnt-in">+{ENGAGE}</span>}
            </div>
            <div className="d" style={{ fontSize: 13, lineHeight: '18px' }}>Adds a different 10% of inactive contacts each time, so they get a chance to come back</div>
          </div>
        </T>
      </Body>
      <MBar step={2} state={state} />
    </>
  )
}

// ─── 4. Details ──────────────────────────────────────────────────────────────

export function MDetailsScreen({ state, looking }: { state: DemoState; looking: string | null }) {
  const cls = (name: string) => `blk ok click ${looking === name ? 'look' : ''}`
  // One rhythm for every block: the check, then a label over its value.
  const blk = { padding: 14, marginBottom: 10, gap: 12, alignItems: 'flex-start' } as const
  const k = { fontSize: 13 }
  const v = { fontSize: 15, marginTop: 3 }
  const line = { fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 } as const
  return (
    <>
      <MHead step={3} />
      <Body>
        <Title>Details</Title>
        <T name="dSender" state={state} className={cls('dSender')} style={blk}>
          <Ok />
          <div style={{ minWidth: 0 }}>
            <div className="k" style={k}>Sender</div>
            <div className="v" style={v}>ANIA KRUK <span style={{ color: 'var(--n-body)' }}>· newsletter@aniakruk.pl</span></div>
          </div>
        </T>
        <T name="dSubject" state={state} className={cls('dSubject')} style={blk}>
          <Ok />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="k" style={k}>Subject</div>
              <span className="gb" style={{ fontSize: 12, margin: 0, padding: '1px 6px' }}>A/B test</span>
            </div>
            <div className="row" style={{ gap: 8, marginTop: 6 }}>
              <span className="vl" style={{ width: 20, height: 20, fontSize: 12, borderRadius: 3, background: 'var(--n-grey)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>A</span>
              <div style={line}>❄️ <span className="tagc" style={{ fontSize: 13 }}>First name</span>, winter sale is here: -20% on gold ✨</div>
            </div>
            <div className="row" style={{ gap: 8, marginTop: 6 }}>
              <span className="vl b" style={{ width: 20, height: 20, fontSize: 12, borderRadius: 3, background: 'var(--n-blue)', color: 'var(--n-blueInk)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>B</span>
              <div style={line}>⏳ <span className="tagc" style={{ fontSize: 13 }}>First name</span>, your -20% on gold ends Sunday</div>
            </div>
          </div>
        </T>
        <T name="dWhen" state={state} className={cls('dWhen')} style={blk}>
          <Ok />
          <div>
            <div className="k" style={k}>When</div>
            <div className="v" style={v}>12 Dec at 18:00 <span style={{ color: 'var(--n-body)' }}>(in 3 days)</span></div>
            <ResendOn compact />
          </div>
        </T>
        <T name="dAudience" state={state} className={cls('dAudience')} style={blk}>
          <Ok />
          <div>
            <div className="k" style={k}>Audience</div>
            <div className="v" style={v}><b style={{ fontWeight: 600 }}>155 110</b> engaged and subscribed</div>
          </div>
        </T>
      </Body>
      <MBar step={3} state={state} primary="Schedule newsletter" icon="calendar-check" />
    </>
  )
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

function MCard({ c, state, name }: { c: Card; state: DemoState; name: string }) {
  return (
    <T name={name} state={state} className={`nc ${c.st}`} style={{ height: 'auto', padding: 10, flexDirection: 'row', gap: 12, marginBottom: 10 }}>
      <div style={{ width: 150, height: 190, flex: 'none', background: '#fff', overflow: 'hidden', position: 'relative' }}>
        <Thumb hero={c.hero} h={190} font={22} logo={38} />
      </div>
      <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 16, fontWeight: 500 }}>{c.n}</div>
        <div style={{ marginTop: 'auto' }}>
          {c.st === 'sent' && (
            <span className="pair"><span className="chip green"><Icon n="send" />Sent</span><span className="chip white">{c.rev}</span></span>
          )}
          {c.st === 'draft' && <span className="chip grey"><Icon n="pencil" />Draft</span>}
          {c.st === 'sched' && (
            <span className="chip" style={{ background: 'var(--n-focus)', color: '#fff' }}><Icon n="calendar-clock" />Scheduled</span>
          )}
        </div>
      </div>
    </T>
  )
}

export function MDashboardScreen({ state, scheduled = false }: { state: DemoState; scheduled?: boolean }) {
  const cards = scheduled ? [{ ...CARDS[0], st: 'sched' as const }, ...CARDS.slice(1)] : CARDS
  return (
    <div style={{ position: 'absolute', inset: 0, padding: `18px ${PAD}px` }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: -0.3 }}>Newsletter</div>
        <div className="btn primary" style={{ height: 38, padding: '0 12px', fontSize: 15 }}><Icon n="plus" />New</div>
      </div>
      <div className="tabs" style={{ display: 'flex', marginTop: 14, marginBottom: 14 }}>
        <div className="on" style={{ flex: 1, justifyContent: 'center', padding: '7px 6px' }}>All <b>8</b></div>
        {scheduled && <div style={{ flex: 1, justifyContent: 'center', padding: '7px 6px' }}>Scheduled <b>1</b></div>}
        <div style={{ flex: 1, justifyContent: 'center', padding: '7px 6px' }}>Sent <b>{scheduled ? 5 : 6}</b></div>
        <div style={{ flex: 1, justifyContent: 'center', padding: '7px 6px' }}>Drafts <b>2</b></div>
      </div>
      {cards.slice(0, 4).map((c, i) => <MCard key={c.n} c={c} state={state} name={`card${i}`} />)}
    </div>
  )
}

export function MScheduledToast({ seconds }: { seconds: number }) {
  return (
    <div className="toast" style={{ left: PAD, right: PAD, bottom: PAD, fontSize: 14, gap: 10, padding: '12px 14px' }}>
      <Icon n="calendar-check" />
      <span style={{ flex: 1 }}>Scheduled for 12 Dec, 18:00</span>
      <b style={{ marginLeft: 0 }}>Undo</b>
      <span className="cd">{seconds} s</span>
      <div className="bar" />
    </div>
  )
}

// ─── Results, full screen ────────────────────────────────────────────────────

/** On a phone the results rise as a sheet from the bottom edge and close from
 *  their own ×, which is why the × carries the `scrim` target the desktop
 *  clicks. */
export function MResultsDrawer({ open, state }: { open: boolean; state: DemoState }) {
  return (
    <>
    <div className="scrim" style={{ opacity: open ? 1 : 0 }} />
    <div className="drawer" style={{ width: '100%', top: 44, padding: `10px ${PAD}px 16px`, borderRadius: '14px 14px 0 0', boxShadow: '0 -8px 32px rgba(0,0,0,.14)', transform: open ? 'none' : 'translateY(105%)', overflow: 'hidden' }}>
      <div style={{ width: 36, height: 4, borderRadius: 2, background: '#DADADA', margin: '0 auto 12px' }} />
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div className="row" style={{ gap: 8 }}>
          <span className="pair"><span className="chip green" style={{ padding: '2px 6px' }}><Icon n="send" />Sent</span></span>
          <span style={{ fontSize: 13, color: 'var(--n-body)' }}>12 Dec at 18:00</span>
        </div>
        <T name="scrim" state={state} style={{ display: 'flex' }}><Icon n="x" style={{ color: 'var(--n-body)' }} /></T>
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, marginTop: 10 }}>Winter sale is here</div>
      <div style={{ fontSize: 14, color: 'var(--n-body)', marginTop: 2 }}>Engaged and subscribed, 155 110 contacts</div>
      <div className="dtabs" style={{ marginTop: 12, whiteSpace: 'nowrap' }}>
        <div className="on" style={{ padding: '8px 8px', fontSize: 14 }}>Overview</div>
        <div style={{ padding: '8px 8px', fontSize: 14 }}>Revenue</div>
        <div style={{ padding: '8px 8px', fontSize: 14 }}>Deliverability</div>
        <div style={{ padding: '8px 8px', fontSize: 14 }}>Clicks</div>
      </div>
      <div style={{ fontSize: 12, color: 'var(--n-body)', marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Icon n="trending-up" style={{ width: 13, height: 13 }} />Compared with your average newsletter
      </div>
      <div className="kpi" style={{ marginTop: 8, padding: '12px 14px' }}>
        <div className="k" style={{ fontSize: 13 }}>Revenue</div>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div className="v" style={{ fontSize: 26 }}>21 773<span>.63</span> zł</div>
          <div style={{ marginBottom: 4 }}><Up v="18%" /></div>
        </div>
        <svg viewBox="0 0 560 110" preserveAspectRatio="none" style={{ width: '100%', height: 70, marginTop: 6 }}>
          <defs>
            <linearGradient id="nl-rev-m" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#24A850" stopOpacity=".22" /><stop offset="1" stopColor="#24A850" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,92 C40,86 60,16 93,14 C130,12 150,54 186,60 C222,66 250,74 280,71 C310,68 340,80 373,82 C406,84 440,87 466,86 C500,84 530,89 560,90 L560,110 L0,110Z" fill="url(#nl-rev-m)" />
          <path d="M0,92 C40,86 60,16 93,14 C130,12 150,54 186,60 C222,66 250,74 280,71 C310,68 340,80 373,82 C406,84 440,87 466,86 C500,84 530,89 560,90" fill="none" stroke="#24A850" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="kpis3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 8 }}>
        {[['Orders', '184', '', '12%'], ['Opened', '38', '.2%', '4%'], ['Clicked', '6', '.4%', '9%']].map(([k, a, b, d]) => (
          <div key={k} className="kpi" style={{ padding: '10px 10px' }}>
            <div className="k" style={{ fontSize: 12 }}>{k}</div>
            <div className="v" style={{ fontSize: 20 }}>{a}<span>{b}</span></div>
            <div style={{ marginTop: 6 }}><Up v={d} /></div>
          </div>
        ))}
      </div>
      <div className="kpi" style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px' }}>
        <Icon n="repeat" style={{ width: 17, height: 17, color: 'var(--n-mintMark)', flex: 'none' }} />
        <div style={{ fontSize: 14, lineHeight: '19px' }}>Smart resend to 95 860 non-openers, <b style={{ fontWeight: 600 }}>+11 240 opens</b></div>
      </div>
      <div className="kpi" style={{ marginTop: 8, background: '#F7FAFF', border: '1px solid #CFE2FF', padding: '10px 12px' }}>
        <div className="row" style={{ justifyContent: 'space-between', fontSize: 14 }}>
          <div className="k" style={{ color: 'var(--n-blueInk)', fontSize: 13 }}>A/B test</div>
          <span>⏳ B won · <b style={{ fontWeight: 600 }}>+14% opens</b></span>
        </div>
      </div>
      <div className="kpi" style={{ marginTop: 8, padding: '10px 12px' }}>
        <div className="k" style={{ marginBottom: 2, fontSize: 13 }}>Most clicked products</div>
        {TOP.slice(0, 2).map(([bp, n, c]) => (
          <div key={n} className="row" style={{ gap: 10, padding: '6px 0', borderTop: '1px solid #EDEDED', fontSize: 14 }}>
            <div style={{ width: 32, height: 32, background: `url(${IMG}cart.jpg) ${bp}/330%`, borderRadius: 2 }} />
            {n}
            <span style={{ marginLeft: 'auto', color: 'var(--n-body)', fontSize: 13 }}>{c}</span>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}
