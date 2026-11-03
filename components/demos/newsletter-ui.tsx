'use client'

import { useTarget } from '@/components/demos/demo-cursor'
import type { MetricsFor, StageMetrics } from '@/components/demos/demo-frame'
import { NL_CSS, NL_ICONS } from '@/components/demos/newsletter-styles'
import type { DemoState } from '@/components/demos/use-demo-script'

/**
 * The redesigned newsletter flow, as coded screens for the four Solution demos.
 *
 * Ported one to one from screens/newsletter.html, the file the static nl-*.png
 * renders come from, so the demos and the screenshots are the same design. The
 * stage is the app's content box only (1846 × 1002), like every edrone demo:
 * no icon rail, no top bar.
 *
 * Everything here is a `div`. Nothing may be focusable inside a demo.
 */

export type NlMetrics = StageMetrics

/** Same breakpoint and phone stage as the other edrone demos. */
const MOBILE_BREAKPOINT = 520
const DESKTOP: NlMetrics = { mobile: false, stageW: 1846, stageH: 1002 }
const PHONE: NlMetrics = { mobile: true, stageW: 390, stageH: 858 }

/** The home card always takes the desktop layout: a portrait phone cannot fill
 *  a landscape slot. Everywhere else a narrow column gets the phone layout,
 *  re-laid out in newsletter-mobile.tsx rather than scaled down. */
export const nlMetrics: MetricsFor<NlMetrics> = (hostWidth, variant) => {
  if (variant === 'phone') return PHONE
  return variant !== 'card' && hostWidth > 0 && hostWidth < MOBILE_BREAKPOINT ? PHONE : DESKTOP
}

export const IMG = '/images/freemium/'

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
      {NL_ICONS[n].map(([tag, attrs], i) => {
        const Tag = tag as 'path'
        return <Tag key={i} {...attrs} />
      })}
    </svg>
  )
}

/** A div the cursor can aim at, drawn pressed while the script holds it down. */
export function T({ name, state, className = '', style, children }: {
  name: string
  state: DemoState
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}) {
  const ref = useTarget(name)
  return (
    <div ref={ref} className={`tg ${className} ${state.pressed === name ? 'pr' : ''}`} style={style}>
      {children}
    </div>
  )
}

/** The root every screen sits in: the scoped stylesheet and its tokens. */
export function NlRoot({ children }: { children: React.ReactNode }) {
  return (
    <div className="nlx">
      {/* As raw HTML: as a text child React escapes the quotes on the server
          but not in the browser, and hydration fails on the mismatch. */}
      <style dangerouslySetInnerHTML={{ __html: NL_CSS }} />
      {children}
    </div>
  )
}

export const Mark = ({ w, h, color = '#1b1b1b' }: { w: number; h: number; color?: string }) => (
  <span className="ak" style={{ width: w, height: h, color }} />
)

// ─── The email ───────────────────────────────────────────────────────────────

export interface Hero {
  img: string; pos: string; t: string[]; dark?: boolean
  /** The block under the hero: heading, one line, button. Defaults to the sale. */
  copy?: [string, string, string]
}

const SALE_COPY: [string, string, string] = ['-20% ON GOLD', 'Only until Sunday, on everything you loved this season.', 'SHOP THE SALE']

export const SALE: Hero = { img: 'loyalty.jpg', pos: '70% 50%', t: ['WINTER', 'SALE'] }

const PRODUCTS: [string, string, string][] = [
  ['8% 70%', 'Gold hoop earrings', '189 zł'],
  ['50% 40%', 'Medallion necklace', '349 zł'],
  ['94% 55%', 'Silver hoops', '169 zł'],
]

export function Mail({ w, hero = SALE, selected = false }: { w: number; hero?: Hero; selected?: boolean }) {
  const s = w / 560
  return (
    <div className="mail" style={{ width: w }}>
      <div className="logo" style={{ padding: `${14 * s}px 0 ${10 * s}px` }}><Mark w={66 * s} h={44 * s} /></div>
      <div className="nav" style={{ fontSize: 9 * s }}>
        <span>NEW IN</span><span>RINGS</span><span>EARRINGS</span><span>NECKLACES</span><span>SALE</span>
      </div>
      <div
        className={`hero ${hero.dark ? 'dark' : ''}`}
        style={{ height: 250 * s, backgroundImage: `url(${IMG}${hero.img})`, backgroundPosition: hero.pos }}
      >
        <div className="ttl" style={{ fontSize: 40 * s }}>
          {hero.t.map((line, i) => <div key={i}>{line}</div>)}
        </div>
      </div>
      <div className="copy" style={{ padding: `${16 * s}px 10% ${6 * s}px` }}>
        <h3 style={{ fontSize: 20 * s }}>{(hero.copy ?? SALE_COPY)[0]}</h3>
        <p style={{ fontSize: 12 * s }}>{(hero.copy ?? SALE_COPY)[1]}</p>
        <span className="cta" style={{ fontSize: 11 * s, padding: `${11 * s}px ${22 * s}px`, width: 'max-content', margin: `${12 * s}px auto ${4 * s}px` }}>{(hero.copy ?? SALE_COPY)[2]}</span>
      </div>
      <div className={selected ? 'sel' : ''} style={{ margin: `${18 * s}px ${selected ? 14 : 0}px 0` }}>
        {selected && (
          <>
            <div className="tag" style={{ fontSize: Math.max(10, 12 * s) }}><Icon n="tag" />Products</div>
            <div className="tools"><Icon n="arrow-up" /><Icon n="arrow-down" /><Icon n="copy" /><Icon n="trash-2" /></div>
          </>
        )}
        <div style={{ textAlign: 'center', fontSize: 13 * s, fontWeight: 600, letterSpacing: 1, paddingTop: 10 * s }}>PICKED FOR YOU</div>
        <div className="prods" style={{ gap: 10 * s, padding: `${14 * s}px 6%` }}>
          {PRODUCTS.map(([bp, n, p]) => (
            <div className="prod" key={n}>
              <div className="img" style={{ backgroundImage: `url(${IMG}cart.jpg)`, backgroundPosition: bp }} />
              <div className="n" style={{ fontSize: 11 * s }}>{n}</div>
              <div className="p" style={{ fontSize: 11 * s }}>{p}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mfoot" style={{ padding: `${22 * s}px ${30 * s}px ${40 * s}px`, fontSize: 10 * s, lineHeight: 1.6 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 30 * s, letterSpacing: 1, color: '#2b2622' }}>
          <span>FREE DELIVERY FROM 200 ZŁ</span><span>30 DAYS TO RETURN</span><span>GIFT WRAPPING</span>
        </div>
      </div>
    </div>
  )
}

/** The preview pane: device switch, and the email as it lands in an inbox. */
function Preview({ hero, empty = false }: { hero?: Hero; empty?: boolean }) {
  return (
    <div className="preview">
      <div className="devices">
        <div className="on"><Icon n="monitor" /></div><div><Icon n="tablet" /></div><div><Icon n="smartphone" /></div>
      </div>
      <div className="inbox">
        <div className="irow">
          <span className="ck" /><Icon n="star" /><span className="snd">ANIA KRUK</span>
          <span className="isub">
            {empty
              ? <span>(no subject)</span>
              : <><b>❄️ Anna, winter sale is here: -20% on gold ✨</b><span> – Only until Sunday 🎁 on everything you loved this season</span></>}
          </span>
          <span className="tm">18:00</span>
        </div>
        <div className="body"><Mail w={560} hero={hero} /></div>
      </div>
    </div>
  )
}

// ─── Wizard header ───────────────────────────────────────────────────────────

export const STEPS = ['Template', 'Design', 'Audience', 'Details']

/** One header for every step: the campaign on the left, steps in the middle,
 *  every action grouped on the right. */
function WizardHead({ step, state, primary = 'Continue', icon }: {
  step: number
  state: DemoState
  primary?: string
  icon?: string
}) {
  return (
    <div className="wh">
      <div className="camp">
        <div className="crumb"><Icon n="arrow-left" />Newsletter</div>
        <div className="nm">Winter sale is here<Icon n="pencil" style={{ color: 'var(--n-body)' }} /></div>
      </div>
      <div className="steps">
        {STEPS.map((label, i) => (
          <div key={label} style={{ display: 'contents' }}>
            {i > 0 && <span className="sep">/</span>}
            <div className={`s ${i < step ? 'done' : i === step ? 'on' : ''}`}>
              <span className="n">{i < step ? <Icon n="check" /> : i + 1}</span>{label}
            </div>
          </div>
        ))}
      </div>
      <div className="acts">
        {step > 0 && <T name="sendTest" state={state} className="btn"><Icon n="send" />Send test</T>}
        <T name="primary" state={state} className="btn primary">
          {icon && <Icon n={icon} />}{primary}{!icon && <Icon n="arrow-right" />}
        </T>
      </div>
    </div>
  )
}

// ─── 1. Template ─────────────────────────────────────────────────────────────

export const TEMPLATES: (Hero & { name: string })[] = [
  { ...SALE, name: 'Sale' },
  { img: 'welcome.jpg', pos: '30% 40%', t: ['GIFT', 'GUIDE'], dark: true, name: 'Gift guide', copy: ['GIFTS UNDER 300 ZŁ', 'Wrapped and ready, delivered before Christmas.', 'SHOP GIFTS'] },
  { img: 'recommendations.jpg', pos: '50% 50%', t: ['NEW', 'IN'], name: 'New in', copy: ['THE MEDALLION EDIT', 'Fresh pieces, just landed in the store.', 'SEE WHAT’S NEW'] },
  { img: 'cart.jpg', pos: '50% 50%', t: ['BEST', 'SELLERS'], name: 'Bestsellers', copy: ['MOST LOVED THIS MONTH', 'The pieces everyone keeps coming back for.', 'SHOP BESTSELLERS'] },
  { img: 'loyalty.jpg', pos: '100% 50%', t: ['BACK IN', 'STOCK'], name: 'Back in stock', copy: ['IT’S BACK', 'Your favourites are on the shelves again.', 'SHOP NOW'] },
  { img: 'restore.jpg', pos: '15% 50%', t: ['HOW TO', 'WEAR IT'], name: 'Style story', copy: ['THREE WAYS TO LAYER', 'How to wear what you already own.', 'READ THE STORY'] },
]

export function Thumb({ hero, h = 250, font = 34, logo = 48 }: { hero: Hero; h?: number; font?: number; logo?: number }) {
  return (
    <div className="mail">
      <div className="logo" style={{ padding: `${logo / 4}px 0 ${logo / 6}px` }}><Mark w={logo} h={logo * 2 / 3} /></div>
      <div
        className={`hero ${hero.dark ? 'dark' : ''}`}
        style={{ height: h, backgroundImage: `url(${IMG}${hero.img})`, backgroundPosition: hero.pos }}
      >
        <div className="ttl" style={{ fontSize: font }}>{hero.t.map((l, i) => <div key={i}>{l}</div>)}</div>
      </div>
    </div>
  )
}

export function TemplateScreen({ state, picked }: { state: DemoState; picked: number }) {
  return (
    <>
      <WizardHead step={0} state={state} />
      <div className="split">
        <Preview hero={TEMPLATES[picked]} />
        <div className="side">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="sect" style={{ margin: 0 }}>Choose a template</div>
            <div className="tabs"><div className="on">Your brand <b>6</b></div><div>Basic <b>12</b></div><div>Seasonal <b>9</b></div></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginTop: 20 }}>
            {TEMPLATES.map((t, i) => (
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
                <div style={{ height: 296, overflow: 'hidden', background: '#fff' }}>
                  <Thumb hero={t} />
                </div>
                <div className="row" style={{ justifyContent: 'space-between', padding: '10px 12px', borderTop: '1px solid var(--n-border)', fontSize: 15, height: 46 }}>
                  {t.name}
                  {i === picked && <span className="chip blue"><Icon n="check" />Selected</span>}
                </div>
              </T>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// ─── 2. Design ───────────────────────────────────────────────────────────────

export function DesignScreen({ state, fromHistory }: { state: DemoState; fromHistory: boolean }) {
  const Toggle = ({ on, label }: { on: boolean; label: string }) => (
    <div className="row" style={{ gap: 10, fontSize: 15, marginBottom: 10 }}><div className={`toggle ${on ? 'on' : ''}`} />{label}</div>
  )
  return (
    <>
      <WizardHead step={1} state={state} />
      <div className="bt">
        <div className="canvas">
          <div className="devices">
            <div className="on"><Icon n="monitor" /></div><div><Icon n="tablet" /></div><div><Icon n="smartphone" /></div>
          </div>
          <T name="productsBlock" state={state} style={{ position: 'absolute', left: '50%', top: -210, transform: 'translateX(-50%)', width: 680, boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
            <Mail w={680} selected />
          </T>
        </div>
        <div className="tabsv">
          <div className="on"><Icon n="shapes" />Content</div>
          <div><Icon n="layout-template" />Blocks</div>
          <div><Icon n="panels-top-left" />Body</div>
          <div><Icon n="images" />Images</div>
          <div><Icon n="cloud-upload" />Uploads</div>
        </div>
        <div className="panel">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 20 }}>
            <div className="row" style={{ gap: 10 }}>
              <span className="chip blue"><Icon n="tag" />Block</span><span style={{ fontSize: 22, fontWeight: 500 }}>Products</span>
            </div>
            <div className="row" style={{ gap: 14, color: 'var(--n-body)' }}><Icon n="copy" /><Icon n="trash-2" /><Icon n="x" /></div>
          </div>
          <div className="label">Which products</div>
          <div className="seg">
            <T name="srcPicked" state={state} className={fromHistory ? '' : 'on'}><Icon n="hand" />Picked by you</T>
            <T name="srcHistory" state={state} className={fromHistory ? 'on' : ''}><Icon n="eye" />From browsing history</T>
          </div>
          <div className="hint">{fromHistory ? 'Last viewed, or your bestsellers' : 'The same products for everyone'}</div>
          <div className="row" style={{ gap: 12, marginTop: 22 }}>
            <div style={{ flex: 1 }}><div className="label">Products</div><div className="field">3<span className="r"><Icon n="chevrons-up-down" /></span></div></div>
            <div style={{ flex: 1 }}>
              <div className="label">Layout</div>
              <div className="seg">
                <div className="on" style={{ justifyContent: 'center' }}><Icon n="columns-3" /></div>
                <div style={{ justifyContent: 'center' }}><Icon n="rows-3" /></div>
              </div>
            </div>
          </div>
          <div className="label" style={{ marginTop: 22 }}>Show</div>
          <Toggle on label="Name" />
          <Toggle on label="Price" />
          <Toggle on={false} label="Old price" />
          <Toggle on={false} label="Buy button" />
        </div>
      </div>
    </>
  )
}

// ─── 3. Audience ─────────────────────────────────────────────────────────────

export const BASE = 154298
export const ENGAGE = 812
/** 155 110: a space between thousands, built by hand because `toLocaleString`
 *  picks a different space on the server than in the browser. */
export const count = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export function AudienceScreen({ state, engage }: { state: DemoState; engage: boolean }) {
  const total = count(BASE + (engage ? ENGAGE : 0))
  return (
    <>
      <WizardHead step={2} state={state} />
      <div className="split">
        <Preview />
        <div className="side">
          <div className="sect">Who gets it</div>
          <div className="segtabs">
            <div className="on"><Icon n="users" />All contacts</div>
            <div><Icon n="filter" />Segment</div>
            <div><Icon n="file-up" />Import file</div>
          </div>
          <div className="aud">
            <div className="label" style={{ color: 'var(--n-body)' }}>Send to</div>
            <div className="row" style={{ gap: 10, fontSize: 16 }}>
              <T name="engaged" state={state} className="sel2">
                <Icon n="zap" style={{ color: '#24A850', fill: '#24A850' }} />Engaged<Icon n="chevrons-up-down" style={{ color: 'var(--n-body)' }} />
              </T>
              and
              <span className="sel2">
                <span style={{ width: 10, height: 10, borderRadius: 5, background: '#24A850' }} />Subscribed<Icon n="chevrons-up-down" style={{ color: 'var(--n-body)' }} />
              </span>
            </div>
            <EngagedHint />
            <div style={{ borderTop: '1px solid #EFEFEF', margin: '20px 0 16px' }} />
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div className="big">{total}</div>
                <div style={{ fontSize: 14, color: 'var(--n-body)', marginTop: 6 }}>contacts</div>
              </div>
            </div>
          </div>
          <T name="engage" state={state} className="opt" style={{ marginTop: 12, alignItems: 'center' }}>
            <div className={`toggle ${engage ? 'on' : ''}`} />
            <div>
              <div className="t row" style={{ gap: 8 }}>
                Smart re-engage
                {engage && <span className="chip mint cnt-in">+{ENGAGE} contacts</span>}
              </div>
              <div className="d">Adds a different 10% of inactive contacts each time, so they get a chance to come back</div>
            </div>
          </T>
        </div>
      </div>
    </>
  )
}

/** What Engaged does, said right under the selector that does it: who it
 *  leaves out, and why that is good for the store. */
export function EngagedHint({ compact = false }: { compact?: boolean }) {
  return (
    <div className="row" style={{ gap: 6, marginTop: 10, fontSize: compact ? 13 : 14, color: 'var(--n-body)', alignItems: 'flex-start', lineHeight: compact ? '18px' : '20px' }}>
      <Icon n="circle-check" style={{ width: 16, height: 16, flex: 'none', marginTop: 2, color: 'var(--n-mintMark)' }} />
      <span>Engaged leaves out <b style={{ fontWeight: 600, color: 'var(--n-ink)' }}>38 412</b> contacts with no opens in 6 months, so you stay out of spam</span>
    </div>
  )
}

// ─── 4. Details ──────────────────────────────────────────────────────────────

/** Smart resend, on by default. Shown under When because it is a second send
 *  date; turning it off happens inside that block, like every other setting. */
export function ResendOn({ compact = false }: { compact?: boolean }) {
  return (
    <div className="row" style={{ gap: 6, marginTop: 6, fontSize: compact ? 13 : 14, color: 'var(--n-body)', flexWrap: 'wrap' }}>
      <Icon n="repeat" style={{ width: compact ? 14 : 15, height: compact ? 14 : 15, color: 'var(--n-mintMark)' }} />
      Smart resend to non-openers{compact ? '' : ' on 13 Dec at 18:00'}
      <span className="chip mint" style={{ padding: '1px 6px', fontSize: 12 }}>On</span>
    </div>
  )
}

export const Ok = () => <span className="okc"><Icon n="check" /></span>

export const DETAIL_BLOCKS = ['dSender', 'dSubject', 'dWhen', 'dAudience'] as const

export function DetailsScreen({ state, looking }: { state: DemoState; looking: string | null }) {
  const cls = (name: string, extra = '') => `blk ok ${extra} ${looking === name ? 'look' : ''}`
  return (
    <>
      <WizardHead step={3} state={state} primary="Schedule newsletter" icon="calendar-check" />
      <div className="split">
        <Preview />
        <div className="side">
          <div className="sect">Details</div>
          <T name="dSender" state={state} className={cls('dSender', 'click')}>
            <Ok />
            <div><div className="k">Sender</div><div className="v">ANIA KRUK <span className="gb">newsletter@aniakruk.pl</span></div></div>
            <Icon n="chevron-right" className="chev" />
          </T>
          <T name="dSubject" state={state} className={cls('dSubject')}>
            <div className="bh">
              <div className="row" style={{ gap: 16 }}><Ok /><div className="bt2">Subject and preheader</div></div>
              <div className="rt"><span className="gb">A/B test · winner after 1 h</span><Icon n="chevron-right" style={{ color: 'var(--n-body)' }} /></div>
            </div>
            <div style={{ paddingLeft: 38 }}>
              <div className="var">
                <span className="vl">A</span>
                <div>
                  <div className="s1">❄️ <span className="tagc">First name</span>, winter sale is here: -20% on gold ✨</div>
                  <div className="s2">Only until Sunday 🎁 on everything you loved this season</div>
                </div>
              </div>
              <div className="var">
                <span className="vl b">B</span>
                <div>
                  <div className="s1">⏳ <span className="tagc">First name</span>, your -20% on gold ends Sunday</div>
                  <div className="s2">Your favourites are still waiting 💛 Free delivery today</div>
                </div>
              </div>
            </div>
          </T>
          <T name="dWhen" state={state} className={cls('dWhen', 'click')}>
            <Ok />
            <div>
              <div className="k">When</div>
              <div className="v">12 Dec at 18:00 <span style={{ color: 'var(--n-body)' }}>(in 3 days)</span></div>
              <ResendOn />
            </div>
            <Icon n="chevron-right" className="chev" />
          </T>
          <T name="dAudience" state={state} className={cls('dAudience', 'click')}>
            <Ok />
            <div>
              <div className="k">Audience</div>
              <div className="v">
                <span className="chip mint"><Icon n="zap" />Engaged</span> and{' '}
                <span className="chip mint"><span style={{ width: 7, height: 7, borderRadius: 4, background: 'var(--n-mintMark)' }} />Subscribed</span>,{' '}
                <b style={{ fontWeight: 600 }}>155 110</b> contacts
              </div>
            </div>
            <Icon n="chevron-right" className="chev" />
          </T>
        </div>
      </div>
    </>
  )
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export interface Card { st: 'sent' | 'draft' | 'sched'; hero: Hero; n: string; s: string; rev?: string; w?: string }

export const CARDS: Card[] = [
  { st: 'sent', hero: SALE, n: 'Winter sale is here', s: '❄️ Anna, winter sale is here: -20% on gold ✨', rev: '+21 773.63 zł', w: '12 Dec' },
  { st: 'sent', hero: { img: 'welcome.jpg', pos: '30% 40%', t: ['GIFTS', 'TO', 'KEEP'], dark: true }, n: 'Christmas gift guide', s: '🎄 Anna, gifts under 300 zł, wrapped and ready', rev: '+18 402.10 zł', w: '5 Dec' },
  { st: 'draft', hero: { img: 'recommendations.jpg', pos: '50% 50%', t: ['NEW', 'IN'] }, n: 'New in: the medallion edit', s: 'Draft, edited 2 days ago' },
  { st: 'sent', hero: { img: 'cart.jpg', pos: '50% 50%', t: ['BLACK', 'WEEK'] }, n: 'Black Week starts now', s: '🖤 Up to -40% on rings, earrings and necklaces', rev: '+44 120.00 zł', w: '25 Nov' },
  { st: 'sent', hero: { img: 'birthday.jpg', pos: '40% 50%', t: ['THE', 'A–Z', 'EDIT'] }, n: 'Your initial, in gold', s: '✨ Anna, letter necklaces are back in stock', rev: '+9 316.42 zł', w: '14 Nov' },
  { st: 'draft', hero: { img: 'restore.jpg', pos: '40% 50%', t: ['SILVER', 'SEASON'] }, n: 'Silver season', s: 'Draft, edited 5 days ago' },
  { st: 'sent', hero: { img: 'winback.jpg', pos: '40% 50%', t: ['STACK', 'YOUR', 'RINGS'] }, n: 'How to stack rings', s: '💍 Three ways to wear what you already own', rev: '+6 210.75 zł', w: '7 Nov' },
  { st: 'sent', hero: { img: 'loyalty.jpg', pos: '30% 50%', t: ['AUTUMN', 'EDIT'] }, n: 'The autumn edit', s: '🍂 Warm gold for colder days', rev: '+12 004.30 zł', w: '24 Oct' },
]

function NewsletterCard({ c, state, name }: { c: Card; state: DemoState; name: string }) {
  return (
    <T name={name} state={state} className={`nc ${c.st}`}>
      <div className="thumb"><Thumb hero={c.hero} /></div>
      <h4>{c.n}</h4>
      <div className="sub">{c.s}</div>
      <div className="foot">
        {c.st === 'sent' && (
          <>
            <span className="pair"><span className="chip green"><Icon n="send" />Sent</span><span className="chip white">{c.rev}</span></span>
            <span className="when">{c.w}</span>
          </>
        )}
        {c.st === 'draft' && <span className="chip grey"><Icon n="pencil" />Draft</span>}
        {c.st === 'sched' && (
          <>
            <span className="chip" style={{ background: 'var(--n-focus)', color: '#fff' }}><Icon n="calendar-clock" />Scheduled</span>
            <span className="when">12 Dec at 18:00</span>
          </>
        )}
      </div>
    </T>
  )
}

/** The newsletter list. `scheduled` shows the first one as just scheduled, the
 *  way the Details demo lands; otherwise it has gone out and earned. */
export function DashboardScreen({ state, scheduled = false }: { state: DemoState; scheduled?: boolean }) {
  const cards = scheduled ? [{ ...CARDS[0], st: 'sched' as const }, ...CARDS.slice(1)] : CARDS
  return (
    <div className="pad">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h1>Newsletter</h1>
        <div className="row" style={{ gap: 8 }}>
          <div className="btn"><Icon n="chart-line" />Reports</div>
          <div className="btn primary"><Icon n="plus" />New newsletter</div>
        </div>
      </div>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 24 }}>
        <div className="tabs">
          <div className="on">All <b>8</b></div>
          {scheduled ? <><div>Scheduled <b>1</b></div><div>Sent <b>5</b></div></> : <div>Sent <b>6</b></div>}
          <div>Drafts <b>2</b></div>
        </div>
        <div className="tabs">
          <div className="on" style={{ padding: '7px 9px' }}><Icon n="layout-grid" /></div>
          <div style={{ padding: '7px 9px' }}><Icon n="table" /></div>
        </div>
      </div>
      <div className="grid4">
        {cards.map((c, i) => <NewsletterCard key={c.n} c={c} state={state} name={`card${i}`} />)}
      </div>
    </div>
  )
}

export function ScheduledToast({ seconds }: { seconds: number }) {
  return (
    <div className="toast">
      <Icon n="calendar-check" />
      <span>Scheduled for 12 Dec at 18:00</span>
      <b>Undo</b>
      <span className="cd">{seconds} s</span>
      <Icon n="x" style={{ color: '#9a9a9a' }} />
      <div className="bar" />
    </div>
  )
}

// ─── Results drawer ──────────────────────────────────────────────────────────

export const Up = ({ v }: { v: string }) => <span className="chip mint"><Icon n="trending-up" />{v}</span>

export const TOP: [string, string, string][] = [
  ['8% 70%', 'Gold hoop earrings', '1 204 clicks'],
  ['50% 40%', 'Medallion necklace', '986 clicks'],
  ['94% 55%', 'Silver hoops', '742 clicks'],
]

export function ResultsDrawer({ open, state }: { open: boolean; state: DemoState }) {
  return (
    <>
      <T name="scrim" state={state} className="scrim" style={{ opacity: open ? 1 : 0, pointerEvents: 'none' }} />
      <div className="drawer" style={{ width: 660, transform: open ? 'none' : 'translateX(110%)' }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="row" style={{ gap: 10 }}>
            <span className="pair"><span className="chip green" style={{ padding: '2px 6px' }}><Icon n="send" />Sent</span></span>
            <span style={{ fontSize: 14, color: 'var(--n-body)' }}>12 Dec at 18:00</span>
          </div>
          <Icon n="x" style={{ color: 'var(--n-body)' }} />
        </div>
        <div style={{ fontSize: 26, fontWeight: 500, marginTop: 12, letterSpacing: -0.2 }}>Winter sale is here</div>
        <div style={{ fontSize: 15, color: 'var(--n-body)', marginTop: 4 }}>Engaged and subscribed, 155 110 contacts</div>
        <div className="dtabs"><div className="on">Overview</div><div>Revenue</div><div>Deliverability</div><div>Clicks</div><div>A/B test</div></div>
        <div style={{ fontSize: 13, color: 'var(--n-body)', marginTop: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon n="trending-up" style={{ width: 14, height: 14 }} />Changes compared with your average newsletter
        </div>
        <div className="kpi" style={{ marginTop: 8 }}>
          <div className="k">Revenue</div>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div className="v" style={{ fontSize: 32 }}>21 773<span>.63</span> zł</div>
            <div className="d" style={{ margin: '0 0 6px' }}><Up v="18%" /></div>
          </div>
          <svg viewBox="0 0 560 110" preserveAspectRatio="none" style={{ width: '100%', height: 110, marginTop: 8 }}>
            <defs>
              <linearGradient id="nl-rev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#24A850" stopOpacity=".22" /><stop offset="1" stopColor="#24A850" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g stroke="#E6E6E6"><line x1="0" y1="18" x2="560" y2="18" /><line x1="0" y1="56" x2="560" y2="56" /><line x1="0" y1="94" x2="560" y2="94" /></g>
            <path d="M0,92 C40,86 60,16 93,14 C130,12 150,54 186,60 C222,66 250,74 280,71 C310,68 340,80 373,82 C406,84 440,87 466,86 C500,84 530,89 560,90 L560,110 L0,110Z" fill="url(#nl-rev)" />
            <path d="M0,92 C40,86 60,16 93,14 C130,12 150,54 186,60 C222,66 250,74 280,71 C310,68 340,80 373,82 C406,84 440,87 466,86 C500,84 530,89 560,90" fill="none" stroke="#24A850" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="row" style={{ justifyContent: 'space-between', fontSize: 12, color: 'var(--n-muted)', marginTop: 4 }}><span>12 Dec</span><span>15 Dec</span><span>18 Dec</span></div>
        </div>
        <div className="kpis3">
          <div className="kpi"><div className="k">Orders</div><div className="v">184</div><div className="d"><Up v="12%" /></div></div>
          <div className="kpi"><div className="k">Opened</div><div className="v">38<span>.2</span>%</div><div className="d"><Up v="4%" /></div></div>
          <div className="kpi"><div className="k">Clicked</div><div className="v">6<span>.4</span>%</div><div className="d"><Up v="9%" /></div></div>
        </div>
        <div className="kpi" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icon n="repeat" style={{ width: 18, height: 18, color: 'var(--n-mintMark)' }} />
          <div style={{ fontSize: 15 }}>Smart resend to 95 860 non-openers, <b style={{ fontWeight: 600 }}>+11 240 opens</b></div>
          <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--n-body)' }}>13 Dec at 18:00</span>
        </div>
        <div className="kpi" style={{ marginTop: 12, background: '#F7FAFF', border: '1px solid #CFE2FF' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="k" style={{ color: 'var(--n-blueInk)' }}>A/B test</div>
            <span style={{ fontSize: 15 }}>⏳ B won · <b style={{ fontWeight: 600 }}>+14% opens</b></span>
          </div>
        </div>
        <div className="kpi" style={{ marginTop: 12 }}>
          <div className="k" style={{ marginBottom: 4 }}>Most clicked products</div>
          {TOP.map(([bp, n, c]) => (
            <div key={n} className="row" style={{ gap: 12, padding: '8px 0', borderTop: '1px solid #EDEDED', fontSize: 15 }}>
              <div style={{ width: 40, height: 40, background: `url(${IMG}cart.jpg) ${bp}/330%`, borderRadius: 2 }} />
              {n}
              <span style={{ marginLeft: 'auto', color: 'var(--n-body)', fontSize: 14 }}>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
