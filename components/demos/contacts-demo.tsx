'use client'

import { useRef } from 'react'
import { MContactsScreen, ContactsScreen, type Email, PreviewDrawer } from '@/components/demos/contacts-ui'
import type { DemoProps } from '@/components/demos/demo-frame'
import { AppWindow, DsFrame } from '@/components/demos/ds/core'
import type { DemoState, Step } from '@/components/demos/use-demo-script'

/**
 * The contacts-activation screen, in the two beats a screenshot cannot carry.
 *
 * The sequence sends different emails rather than the same one again, and each
 * card holds its own subject, so the row states that standing still. Then the
 * content itself, written by AI against the store's own branding: the cursor
 * opens the first two cards in turn and reads each preview down to the footer.
 * Two, not one: one drawer shows an email, two show that the emails differ
 * while the branding around them does not.
 *
 * Built on the demo design system (ds/), in the app window at the site's
 * shared 3:2 stage, with its own phone layout.
 */

const EMAILS: Email[] = [
  {
    subject: 'Safe shopping, how we protect your data',
    preheader: 'No offers, no discount codes. Just what happens to your details when you buy.',
    when: '20 Dec at 14:48',
    due: 'Sent',
    hero: ['SAFE', 'SHOPPING'],
    heading: 'What happens to your details when you buy',
    body: 'Your card never touches our servers, your address is stored only for as long as an order needs it, and the whole thing is checked twice a year by an outside auditor. No offers in this one, we just thought you should know.',
  },
  {
    subject: 'How we keep your account safe',
    preheader: 'The three things we do behind the scenes so you never have to think about them.',
    when: '16 Jan at 14:48',
    due: 'In 27 days',
    hero: ['ACCOUNT', 'SECURITY'],
    heading: 'Three things we do so you don’t have to',
    body: 'Every order you place is encrypted end to end, every payment runs through our provider rather than our own servers, and nobody at ANIA KRUK can see your card details. We check the whole thing twice a year with an outside auditor, and we publish what they find.',
  },
]

/** Where the cursor rests to read: the email scrolls only while it is there. */
const EMAIL = 'emailBody'
/** The dimmed screen beside the drawer, or the × on a phone. */
const AWAY = 'awayFromDrawer'

const SCRIPT: Step[] = [
  { kind: 'wait', ms: 900 },
  ...EMAILS.flatMap((_, i): Step[] => [
    { kind: 'click', target: `card${i + 1}` },
    { kind: 'screen', index: i + 1 },
    // Let the drawer land before the pointer sets off after it.
    { kind: 'wait', ms: 600 },
    { kind: 'move', target: EMAIL },
    { kind: 'wait', ms: 2600 },
    { kind: 'click', target: AWAY },
    { kind: 'screen', index: 0 },
    // A longer beat after the last one, so the loop does not snap round.
    { kind: 'wait', ms: i === EMAILS.length - 1 ? 1600 : 800 },
  ]),
]

/** The poster: the dashboard with nothing open. */
const REST: Partial<DemoState> = { screen: 0 }

export function ContactsDemo(props: DemoProps) {
  // The drawer keeps rendering while it slides back out, by which time `screen`
  // has returned to 0, so which email it showed has to survive that.
  const lastOpened = useRef(0)

  return (
    <DsFrame script={SCRIPT} rest={REST} props={props}>
      {(s, phone) => {
        if (s.screen > 0) lastOpened.current = s.screen - 1
        const drawer = (
          <PreviewDrawer
            open={s.screen > 0}
            email={EMAILS[lastOpened.current]}
            state={s}
            scrolling={s.cursor === EMAIL && s.screen > 0}
            phone={phone}
          />
        )
        return phone
          ? <><MContactsScreen state={s} />{drawer}</>
          : <AppWindow active="users" overlay={drawer}><ContactsScreen state={s} /></AppWindow>
      }}
    </DsFrame>
  )
}
