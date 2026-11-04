'use client'

import { Roboto } from 'next/font/google'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTarget } from '@/components/demos/demo-cursor'
import { DemoFrame, type DemoProps } from '@/components/demos/demo-frame'
import { Park } from '@/components/demos/ds/core'
import { C, Screen, TYPEFACE } from '@/components/demos/edrone-tokens'
import {
  arriveOf, CollapsibleField, Confetti, DustBurst, leaveOf, metricsForStoryDesktop, type StoryMetrics,
  StepDots, SuccessScreen,
} from '@/components/demos/signup-story-ui'
import {
  Divider, Field, GoogleMark, Heading, Label, Legal, OAuthRow, Subtitle, Underlined, YellowButton,
} from '@/components/demos/signup-ui'
import type { DemoState, Step } from '@/components/demos/use-demo-script'

/** Google's own sign-in pages set in Roboto; DM Sans there reads as a copy. */
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500'] })

// `useLayoutEffect` is a no-op warning on the server — same guard
// `demo-frame.tsx` already uses.
const useMeasure = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * The shipped signup, played on a desktop stage: the form, Google sign-in
 * through a real account picker, step 2, and the account it just created. It
 * is the home card, the case study hero and a tile in the case study's UI row.
 *
 * `FormScreen` still carries the old four-field form it grew out of (the phone
 * field, Name and Shop URL leaving to step 2); the rest state below starts it
 * already in its shipped shape, with those fields gone.
 */

export const FORM = 1
export const STEP2 = 2
export const SUCCESS = 3

/** The account row the script picks in Google's chooser. */
const CHOOSER_ACCOUNT = 'chooser-account'
/** Where the pointer drifts once the account exists, clear of the copy. */
const PARK = 'park'

// SSO through to success, behind a form that starts in its shipped shape.
const FIXED_SCRIPT: Step[] = [
  { kind: 'wait', ms: 1400 },

  { kind: 'move',  target: 'google' },
  { kind: 'click', target: 'google' },
  { kind: 'set',   field: 'chooserOpen', text: '1' },
  { kind: 'wait',  ms: 1800 },
  { kind: 'move',  target: CHOOSER_ACCOUNT },
  { kind: 'click', target: CHOOSER_ACCOUNT },
  { kind: 'set',   field: 'chooserOpen', text: '0' },
  { kind: 'wait',  ms: 550 },

  { kind: 'screen', index: STEP2 },
  { kind: 'wait',   ms: 500 },
  { kind: 'move',   target: 'name' },
  { kind: 'click',  target: 'name' },
  { kind: 'type',   field: 'name', text: 'My Store', cps: 13 },
  { kind: 'wait',   ms: 350 },
  { kind: 'click',  target: 'url' },
  { kind: 'type',   field: 'url',  text: 'mystore.com', cps: 15 },
  { kind: 'wait',   ms: 650 },

  { kind: 'click',  target: 'create' },
  { kind: 'screen', index: SUCCESS },
  { kind: 'move',   target: PARK },
  { kind: 'wait',   ms: 1900 },
]
/** Phone already gone, already split — the fields the redesign actually
 *  shipped with, not the four-field original this card never shows. */
const FIXED_REST: Partial<DemoState> = {
  screen: FORM,
  values: { phonePhase: 'gone', nameUrlLeave: 'gone', splitDone: '1' },
}

/** The home card's cut on a desktop stage: same script, same screens, laid
 *  out for a landscape slot instead of a phone. */
export function SignupStoryFixedDesktopDemo(props: DemoProps) {
  return (
    <DemoFrame
      script={FIXED_SCRIPT} restState={FIXED_REST} metrics={metricsForStoryDesktop}
      ink={C.ink} typeface={TYPEFACE} holdLastFrame
      {...props}
    >
      {(state, m) => <SignupStoryScreens state={state} m={m} />}
    </DemoFrame>
  )
}

export function SignupStoryScreens({ state, m }: { state: DemoState; m: StoryMetrics }) {
  return (
    <>
      <Park name={PARK} x="66%" y="78%" />
      <div
        className="relative flex h-full w-full items-center justify-center bg-white"
        style={{ fontFamily: 'var(--font-dm-sans)', color: C.ink }}
      >
        <div
          key={state.screen}
          style={{ width: m.column }}
        >
          {state.screen === FORM && <FormScreen state={state} m={m} />}
          {state.screen === STEP2 && <StepTwo state={state} m={m} />}
          {state.screen === SUCCESS && <SuccessScreen m={m} />}
        </div>
        {state.screen === FORM && (
          <GoogleChooser open={state.values.chooserOpen === '1'} state={state} m={m} />
        )}
      </div>
      {state.screen === SUCCESS && <Confetti m={m} />}
    </>
  )
}

interface ScreenProps {
  state: DemoState
  m: StoryMetrics
}

/**
 * The old form and step 1 of the new flow, as one persistently-mounted
 * screen: `phonePhase` collapses the phone field out of it, `nameUrlLeave`
 * moves Name and Shop URL out **together** — one shared value, not two
 * independently-timed ones, so the two fields travel to step 2 as a single
 * motion rather than one trailing the other — and once they're gone,
 * `splitDone` swaps the remaining copy over to the new flow's: the same "one
 * thing, transforming" the field removals already are, not a cut to a
 * different component.
 *
 * Field order is Name, Email, Shop URL, **Phone last** — not the product's
 * own order. The phone number is the one field that is deleted outright
 * (Name/Shop URL only relocate to step 2), and putting the thing that
 * disappears at the very end of the list means removing it never requires
 * anything below it to reflow past where it used to be — it just goes,
 * cleanly, off the bottom.
 */
export function FormScreen({ state, m }: ScreenProps) {
  const phoneLeave = leaveOf(state.values.phonePhase)
  const nameUrlLeave = leaveOf(state.values.nameUrlLeave)
  const split = state.values.splitDone === '1'

  // The phone field's own box, measured the instant it starts leaving — not
  // computed from the metrics that place it, because that formula would have
  // to re-derive exactly how tall a wrapped two-line subtitle rendered above
  // it. A measurement is the whole point of "measure, never eyeball".
  //
  // Shown for as long as `phoneLeave` sits strictly between 0 and 1 — a plain
  // function of state, not a timer: the old version cleared itself after a
  // fixed 900ms regardless of where the reader had actually scrolled to, so
  // scrubbing slowly through the fade left the dust vanishing mid-scroll,
  // and scrubbing back over it never brought it back at all.
  const phoneRef = useRef<HTMLDivElement>(null)
  const dissolving = phoneLeave > 0 && phoneLeave < 1
  const [dustBox, setDustBox] = useState<{ top: number; height: number } | null>(null)

  useMeasure(() => {
    if (!dissolving) { setDustBox(null); return }
    // `top` is local to `phoneRef` itself, not the page: `phoneRef` wraps
    // nothing but this field, and `DustBurst` is positioned inside it, so
    // the field's own top edge is 0, not `phoneRef.offsetTop` (which is the
    // field's distance from the *screen's* top) — that mistake put the burst
    // roughly one field-position too far down, in the empty space below the
    // legal text rather than over the phone number it was supposed to be.
    setDustBox((prev) => prev ?? (phoneRef.current && { top: 0, height: phoneRef.current.offsetHeight }) ?? null)
  }, [dissolving])

  return (
    <Screen>
      {split && <StepDots active={0} />}
      <div style={{ marginTop: split ? m.gapDotsHeading : 0, width: '100%' }}>
        <Heading size={split ? m.heading : m.headingOld}>Create an account</Heading>
      </div>
      <Subtitle m={m}>
        {split
          ? 'Sign up to get started in under a minute'
          : 'We need a few details to set up your marketing automation.'}
      </Subtitle>

      <CollapsibleField
        leave={nameUrlLeave} mode="relocate" label="Name" name="old-name" placeholder="John Doe"
        state={state} m={m} topGap={m.gapFirstLabel}
      />

      {/* Once Name (and Shop URL beside it) have fully left, Email becomes
          the form's lead field and takes the larger "first field" gap instead
          of the field-to-field one — animated, so the gap widens rather than
          jumping. */}
      <Label
        m={m}
        style={{
          marginTop: m.gapFieldLabel + (m.gapFirstLabel - m.gapFieldLabel) * nameUrlLeave,
          transition: 'margin-top 300ms ease-out',
        }}
      >
        Email
      </Label>
      <Field
        name="old-email" placeholder={split ? 'you@email.com' : 'user@email.com'}
        state={state} m={m} style={{ marginTop: m.gapLabelField }}
      />

      <CollapsibleField
        leave={nameUrlLeave} mode="relocate" label="Shop URL" name="old-url" placeholder="www.yourstore.com"
        prefix="https://" prefixWidth={m.prefixWOld} state={state} m={m}
      />

      <div ref={phoneRef} className="relative">
        <CollapsibleField leave={phoneLeave} label="Phone" name="old-phone" placeholder="123 456 789" state={state} m={m} />
        {dustBox && <DustBurst top={dustBox.top} height={dustBox.height} m={m} />}
      </div>

      <YellowButton
        target={split ? 'submit' : 'continue'} state={state} m={m}
        height={split ? m.buttonH : m.buttonHOld} style={{ marginTop: m.gapFieldButton }}
      >
        {split ? 'Sign in with Email' : 'Continue'}
      </YellowButton>

      <Divider m={m} style={{ marginTop: m.gapButtonDivider }}>Or continue with</Divider>
      <OAuthRow m={m} state={state} style={{ marginTop: m.gapDividerOAuth }} />

      <Legal m={m} style={{ marginTop: m.gapOAuthLegal }}>
        {split ? (
          <>By clicking continue, you agree to our <Underlined>Terms of Service</Underlined> and{' '}
            <Underlined>Privacy Policy</Underlined>.</>
        ) : (
          <>By creating an account, you agree to the <Underlined>Terms of Service</Underlined> and{' '}
            <Underlined>Privacy Policy</Underlined>.</>
        )}
      </Legal>
    </Screen>
  )
}

/** Google's sign-in palette, from its own account pages. */
const G = { ink: '#1F1F1F', body: '#444746', line: '#E3E3E3', link: '#0B57D0', hover: 'rgba(31, 31, 31, 0.08)', press: 'rgba(31, 31, 31, 0.14)' }

const ACCOUNTS = [
  { name: 'Anna Kowalska', email: 'anna@mystore.com', initial: 'A', bg: '#7B5E9E' },
  { name: 'Marta Nowak', email: 'marta.nowak@gmail.com', initial: 'M', bg: '#0B8043' },
]

const Avatar = ({ children, bg }: { children: React.ReactNode; bg: string }) => (
  <span
    aria-hidden
    style={{ width: 28, height: 28, borderRadius: '50%', background: bg, color: '#FFFFFF', fontSize: 14, fontWeight: 500 }}
    className="flex shrink-0 items-center justify-center"
  >
    {children}
  </span>
)

/**
 * The account picker a real Google sign-in opens — the thing the old SSO
 * button never actually did. Drawn after Google's own "Sign in with Google"
 * page, in its type and palette: picking an account is the whole action, so
 * there is no Continue button, the script clicks the first row.
 *
 * On desktop Google opens its own window, so the picker is a window in the
 * middle of the stage, scaled up by the ratio the desktop form's type runs at
 * over the phone's. On a phone it sheets over the whole screen. Stays mounted
 * and animates on `open`, the same idiom the DS drawer uses for the same
 * reason: a panel that unmounts on close can only ever animate one way.
 */
export function GoogleChooser({ open, state, m }: { open: boolean; state: DemoState; m: StoryMetrics }) {
  const pickRef = useTarget(CHOOSER_ACCOUNT)
  const picking = state.pressed === CHOOSER_ACCOUNT
  const over = state.cursor === CHOOSER_ACCOUNT && open

  return (
    <>
      <div className="demo-scrim pointer-events-none absolute inset-0 z-10" style={{ background: 'rgba(5, 5, 5, 0.32)', opacity: open ? 1 : 0 }} />
      <div
        className={`${roboto.className} demo-drawer absolute z-20 overflow-hidden ${m.mobile ? 'inset-x-0 bottom-0' : ''}`}
        style={{
          background: '#FFFFFF',
          color: G.ink,
          ...(m.mobile ? {
            transform: open ? 'none' : 'translateY(calc(100% + 24px))',
            borderRadius: '16px 16px 0 0',
            boxShadow: '0 -8px 30px rgba(5, 5, 5, 0.18)',
          } : {
            left: '50%', top: '50%', width: 450,
            transform: `translate(-50%, -50%) scale(${open ? 1.3 : 1.2})`,
            opacity: open ? 1 : 0,
            borderRadius: 8,
            boxShadow: '0 1px 3px rgba(60, 64, 67, 0.3), 0 4px 8px 3px rgba(60, 64, 67, 0.15)',
          }),
        }}
      >
        <div className="flex items-center" style={{ gap: 12, padding: '14px 24px', borderBottom: `1px solid ${G.line}` }}>
          <GoogleMark size={18} />
          <span style={{ fontSize: 14 }}>Sign in with Google</span>
        </div>

        <div style={{ padding: '28px 24px 24px' }}>
          <div style={{ fontSize: 24, lineHeight: '32px' }}>Choose an account</div>
          <div style={{ marginTop: 8, fontSize: 16, lineHeight: '24px' }}>
            to continue to <span style={{ color: G.link, fontWeight: 500 }}>My Store</span>
          </div>

          <div style={{ marginTop: 24, borderTop: `1px solid ${G.line}` }}>
            {ACCOUNTS.map((a, i) => (
              <div
                key={a.email}
                ref={i === 0 ? (pickRef as React.Ref<HTMLDivElement>) : undefined}
                className="flex items-center"
                style={{
                  gap: 12, padding: '12px 8px', margin: '0 -8px',
                  borderBottom: `1px solid ${G.line}`,
                  background: i === 0 && picking ? G.press : i === 0 && over ? G.hover : 'transparent',
                  transition: 'background 120ms ease-out',
                }}
              >
                <Avatar bg={a.bg}>{a.initial}</Avatar>
                <span className="flex min-w-0 flex-col">
                  <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500 }}>{a.name}</span>
                  <span style={{ fontSize: 12, lineHeight: '16px', color: G.body }}>{a.email}</span>
                </span>
              </div>
            ))}
            <div className="flex items-center" style={{ gap: 12, padding: '12px 0', borderBottom: `1px solid ${G.line}` }}>
              <span aria-hidden style={{ width: 28, height: 28 }} className="flex shrink-0 items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={G.body} strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3.2" /><path d="M6.2 18.6c1.4-2 3.4-3 5.8-3s4.4 1 5.8 3" />
                </svg>
              </span>
              <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500 }}>Use another account</span>
            </div>
          </div>

          <p style={{ marginTop: 24, fontSize: 12, lineHeight: '16px', color: G.body }}>
            Before using this app, you can review My Store&rsquo;s <span style={{ color: G.link, fontWeight: 500 }}>privacy policy</span> and <span style={{ color: G.link, fontWeight: 500 }}>terms of service</span>.
          </p>
        </div>
      </div>
    </>
  )
}

/** Step 2 — the account already exists by the time a visitor lands here
 *  through SSO, so the copy asks for the rest as a formality, not a signup. */
export function StepTwo({ state, m }: ScreenProps) {
  const backRef = useTarget('back')

  // `screenPhase` stages the whole screen assembling itself, not just its
  // fields arriving — `SignupSplitArriveDemo` is the only demo that ever
  // sets it (starting on 'hidden'), so every other route through step 2
  // (the full story, the fixed hero/thumbnail demo, anywhere else this
  // screen is pinned) never touches it and both read as fully built,
  // same as before this existed.
  const phase = state.values.screenPhase
  const showChrome = phase !== 'hidden'
  const showButtons = phase !== 'hidden' && phase !== 'chrome'

  return (
    <Screen>
      {/* The dots/heading/subtitle land first — the screen's own chrome
          appearing before anything it asks for does. */}
      <div
        style={{
          opacity: showChrome ? 1 : 0,
          transform: showChrome ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 300ms ease-out, transform 300ms ease-out',
        }}
      >
        <StepDots active={1} />
        <div style={{ marginTop: m.gapDotsHeading, width: '100%' }}>
          <Heading size={m.heading}>You&apos;re almost there</Heading>
        </div>
        <Subtitle m={m}>Share a few details so we can personalize your experience.</Subtitle>
      </div>

      {/* Arrives from the left, not just present: `SignupSplitArriveDemo`
          plays this alongside `SignupSplitDemo`, timed so Name and Shop URL
          land here at the exact moment they finish leaving the old form —
          one motion crossing both cards, not two unrelated screens. Every
          other demo that reaches step 2 never touches `arrive`, so
          `arriveOf`'s own default (fully here) leaves them untouched. */}
      {/* A flex column, as `Screen` is: the labels are spans, and a span's
          top margin does nothing in a plain block. */}
      <div
        className="flex w-full flex-col"
        style={{
          opacity: arriveOf(state.values.arrive),
          transform: `translateX(${(1 - arriveOf(state.values.arrive)) * -64}px)`,
          transition: 'opacity 300ms ease-out, transform 300ms ease-out',
        }}
      >
        <Label m={m} style={{ marginTop: m.gapFirstLabel - 5 }}>Name</Label>
        <Field name="name" placeholder="John Doe" state={state} m={m} style={{ marginTop: m.gapLabelField }} />

        <Label m={m} style={{ marginTop: m.gapFieldLabel }}>Shop URL</Label>
        <Field
          name="url"
          placeholder="www.yourstore.com"
          prefix="https://"
          state={state}
          m={m}
          style={{ marginTop: m.gapLabelField }}
        />
      </div>

      {/* Buttons close the screen out last — nothing to submit until
          everything above it exists. */}
      <div
        style={{
          marginTop: m.gapFieldButton, gap: m.backGap,
          opacity: showButtons ? 1 : 0,
          transform: showButtons ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 300ms ease-out, transform 300ms ease-out',
        }}
        className="flex"
      >
        <div
          ref={backRef as React.Ref<HTMLDivElement>}
          style={{ width: m.backW, height: m.buttonH, borderRadius: 3, border: `1px solid ${C.border}` }}
          className="flex shrink-0 items-center justify-center"
        >
          <svg width={19} height={19} viewBox="0 0 22 22" fill="none">
            <path d="M13 5l-6 6 6 6M6 11h11" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <YellowButton target="create" state={state} m={m} style={{ flex: 1 }}>
          Get started
        </YellowButton>
      </div>
    </Screen>
  )
}
