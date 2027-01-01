import { SCREEN_FRAME } from '@/lib/surfaces'

function youtubeId(href?: string) {
  if (!href) return null
  try {
    const url = new URL(href)
    if (url.hostname.includes('youtu.be')) return url.pathname.slice(1)
    return url.searchParams.get('v')
  } catch {
    return null
  }
}

export function CustomerQuote({ text, author, href }: { text: string; author: string; href?: string }) {
  const video = youtubeId(href)

  return (
    <figure className="m-0 grid w-full items-stretch gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 lg:p-12">
      <div className="flex flex-col justify-center gap-5">
        <blockquote className="m-0 font-display text-pretty text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-[1.35] tracking-[-0.025em] text-[var(--color-500)]">
          {text}
        </blockquote>
        <figcaption className="text-body-2 text-[var(--color-300)]">
          {href && !video ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors duration-300 hover:text-[var(--color-500)]">{author}</a>
          ) : author}
        </figcaption>
      </div>

      {video && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch on YouTube: ${author}`}
          className={`group relative block aspect-video ${SCREEN_FRAME} transition-[box-shadow,scale] duration-[900ms] ease-[var(--ease-out-soft)] hover:delay-[80ms] hover:scale-[1.025] hover:shadow-[0_4px_8px_rgba(20,20,18,0.06),0_40px_80px_-24px_rgba(20,20,18,0.42)] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-500)]`}
        >
          <img
            src={`https://i.ytimg.com/vi/${video}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <span className="glass absolute left-1/2 top-1/2 inline-flex size-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[var(--color-500)] transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-110 group-hover:delay-[80ms]">
            <svg width="17" height="17" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M3.5 2.1v9.8a.8.8 0 0 0 1.2.7l8-4.9a.8.8 0 0 0 0-1.4l-8-4.9a.8.8 0 0 0-1.2.7Z" />
            </svg>
          </span>
        </a>
      )}
    </figure>
  )
}
