'use client'

import { Icon, Mark } from '@/components/demos/ds/core'

/** The store's email, shared by every demo that shows one. */

export const IMG = '/images/freemium/'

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

/**
 * The store's email, at any width: logo, nav, hero, a copy block, the picked
 * products, and the footer. `products={false}` drops the products block, for a
 * message with nothing to sell; `selected` draws the editor's selection round it.
 */
export function Mail({ w, hero = SALE, selected = false, products = true }: { w: number; hero?: Hero; selected?: boolean; products?: boolean }) {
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
      {products && <div className={selected ? 'sel' : ''} style={{ margin: `${18 * s}px ${selected ? 14 : 0}px 0` }}>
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
      </div>}
      <div className="mfoot" style={{ padding: `${22 * s}px ${30 * s}px ${40 * s}px`, fontSize: 10 * s, lineHeight: 1.6 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 30 * s, letterSpacing: 1, color: '#2b2622' }}>
          <span>FREE DELIVERY FROM 200 ZŁ</span><span>30 DAYS TO RETURN</span><span>GIFT WRAPPING</span>
        </div>
        <div style={{ marginTop: 14 * s }}>ANIA KRUK, ul. Krupnicza 12, 31-123 Kraków, Poland</div>
        <div style={{ marginTop: 4 * s, textDecoration: 'underline' }}>Unsubscribe · Manage preferences</div>
      </div>
    </div>
  )
}

