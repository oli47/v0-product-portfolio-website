'use client'

import type { DemoRowItem, ProcessBlock } from '@/lib/projects'
import { Bold } from '@/components/bold'
import { Collapse } from '@/components/collapse'
import { CustomerQuote } from '@/components/customer-quote'
import { ClickableDemo } from '@/components/clickable-demo'
import { ClickableImage } from '@/components/clickable-image'
import { DESKTOP_RATIO as DS_RATIO } from '@/components/demos/ds/core'
import { SCREEN_FRAME } from '@/lib/surfaces'

/** The mat every framed block sits in: the hero and the Outcome card. */
export const FRAME_PAD = 'p-6 sm:p-10'

type CopyBlock = Exclude<ProcessBlock, { kind: 'demo-row' }>
type RowBlock = Extract<ProcessBlock, { kind: 'demo-row' }>

export function ProcessBlocks({ blocks }: { blocks: ProcessBlock[] }) {
  // Consecutive copy (text, lists, a collapse) shares a 16px rhythm.
  const grouped: (CopyBlock[] | RowBlock)[] = []
  let run: CopyBlock[] = []
  for (const block of blocks) {
    if (block.kind === 'demo-row') {
      if (run.length) { grouped.push(run); run = [] }
      grouped.push(block)
    } else {
      run.push(block)
    }
  }
  if (run.length) grouped.push(run)

  // Law of proximity: copy sits close to the picture it introduces, and the
  // picture is set well apart from whatever copy comes after it. A row with
  // its own `caption` carries its paragraph underneath instead, as close.
  // A caption ends its row on copy, so what follows it needs less of a break
  // than after a bare picture: 32px above the caption and 80px below read as
  // two unrelated gaps.
  const spacing = (i: number) => {
    if (i === 0) return ''
    const prev = grouped[i - 1]
    if (Array.isArray(prev)) return 'mt-8'
    return prev.caption ? 'mt-14' : 'mt-20'
  }

  return (
    <div className="flex flex-col">
      {grouped.map((item, i) =>
        Array.isArray(item) ? (
          <div key={i} className={`flex flex-col gap-4 ${spacing(i)}`}>
            {item.map((block, j) => <CopyItem key={j} block={block} />)}
          </div>
        ) : (
          <div key={i} className={spacing(i)}>
            <DemoRow demos={item.demos} />
            {item.caption && (
              <p className="mt-8 text-body-2 text-[var(--color-500)] text-pretty">
                <Bold text={item.caption} />
              </p>
            )}
          </div>
        )
      )}
    </div>
  )
}

function CopyItem({ block }: { block: CopyBlock }) {
  switch (block.kind) {
    case 'collapse':
      return (
        <Collapse label={block.label}>
          <ProcessBlocks blocks={block.blocks} />
        </Collapse>
      )
    case 'list':
      return (
        <ul className="flex flex-col gap-2 list-disc pl-5 marker:text-[var(--accent)]">
          {block.items.map((text, k) => (
            <li key={k} className="text-body-2 text-[var(--color-500)] text-pretty">
              <Bold text={text} />
            </li>
          ))}
        </ul>
      )
    case 'text':
      return (
        <p className="text-body-2 text-[var(--color-500)] text-pretty">
          <Bold text={block.content} />
        </p>
      )
  }
}

/**
 * Out of the text measure to the full width of the window, every tile holding
 * a 16:9 frame, so every row on every case study is the same height at the
 * same width. A screenshot fits the frame (`crop` covers it around a point
 * instead); a demo fits its width; a quote takes the row's height.
 *
 * One column, never wider than a tile would be in two columns, so a
 * screenshot stays readable without filling the whole window.
 */
/**
 * How wide a case study tile may grow. Narrower than the home grid's
 * `--visual`, so an enlarged demo is clearly bigger than the inline one.
 */
export const TILE_MAX = 'sm:max-w-[64rem]'

/** Out of the text measure to the full width of the window. */
export const FULL_BLEED = 'relative left-1/2 w-screen -translate-x-1/2 px-5 sm:px-10'

/** A screen on its mat: a hairline and a soft shadow lift it off the mat, the
 *  way a product shot is presented, rather than printing it flat. */
export const SCREEN = `screen-zoom ${SCREEN_FRAME}`

export const MAT = 'rounded-[0.75rem] sm:rounded-[1rem] bg-[var(--panel)]'

export const MAT_PAD = 'p-5 sm:p-[clamp(2.5rem,7%,6rem)]'

function DemoRow({ demos }: { demos: DemoRowItem[] }) {
  const tile = 'frame-hover relative rounded-[0.75rem] sm:rounded-[1rem] overflow-hidden'
  const tileStyle = { backgroundColor: 'var(--panel)' }
  const frame = 'aspect-video w-full overflow-hidden rounded-[0.125rem] flex items-center justify-center'

  return (
    <div className={FULL_BLEED}>
      <div className={`mx-auto grid gap-4 ${TILE_MAX}`}>
        {demos.map((item, j) => {
          if (typeof item !== 'string' && 'quote' in item) {
            return (
              <div key={j} className="relative sm:flex sm:items-center">
                <CustomerQuote text={item.quote} author={item.author} href={item.href} />
              </div>
            )
          }

          if (typeof item !== 'string' && 'src' in item) {
            // A crop or a bleed is a deliberate detail of a screen and keeps
            // its 16:9 window. A whole screen shows whole, at its own shape,
            // lifted off the mat like every other screen on the site.
            if (item.crop || item.bleed) {
              return (
                // `bleed: 'top-left'`: a crop of the app's corner runs off the
                // tile's top and left edges, matted only right and below.
                <div key={j} className={`${tile} ${item.bleed ? 'pr-6 pb-6 sm:pr-10 sm:pb-10' : FRAME_PAD}`} style={tileStyle}>
                  <div className={frame}>
                    <ClickableImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width ?? 1340}
                      height={item.height ?? 821}
                      className="w-full h-full object-cover"
                      objectPosition={item.crop ?? 'left top'}
                    />
                  </div>
                </div>
              )
            }
            // A screenshot with its own window frame gets the screens' shape
            // but not their border: it would draw a second frame round the first.
            if (item.window) {
              return (
                <div key={j} className={`${tile} ${MAT_PAD}`} style={tileStyle}>
                  <div className="flex w-full items-center justify-center" style={{ aspectRatio: DS_RATIO }}>
                    <ClickableImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width ?? 1340}
                      height={item.height ?? 821}
                      className="block w-full h-auto"
                    />
                  </div>
                </div>
              )
            }
            return (
              <div key={j} className={`${tile} ${MAT_PAD}`} style={tileStyle}>
                <div className={SCREEN}>
                  <ClickableImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width ?? 1340}
                    height={item.height ?? 821}
                    className="block w-full h-auto"
                  />
                </div>
              </div>
            )
          }

          // A demo takes its own stage's shape, so the layout follows the
          // screen: the desktop one in a wide tile, the phone one on a phone.
          const { demo, step } = typeof item === 'string' ? { demo: item, step: undefined } : item
          return (
            <div key={j} className={`${tile} ${MAT_PAD}`} style={tileStyle}>
              <ClickableDemo id={demo} label="Product walkthrough" pinnedScreen={step} variant="inline" screen={SCREEN} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
