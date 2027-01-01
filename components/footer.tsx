import { content } from '@/lib/content'
import { DitherBand } from '@/components/dither-band'

export function Footer() {
  return (
    <footer>
      <div className="px-5 sm:px-10">
        <div className="mx-auto flex max-w-[var(--visual)] items-center justify-between gap-4 pt-16 pb-6 text-[0.8125rem] font-medium tracking-[-0.02em] text-[var(--color-300)]">
          <span>© 2026 {content.nav.name}</span>
          <span>Built with Claude Code</span>
        </div>
      </div>
      <DitherBand className="h-[clamp(5rem,12vw,9rem)] w-full" />
    </footer>
  )
}
