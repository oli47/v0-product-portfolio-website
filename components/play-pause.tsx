'use client'

export function PlayPause({ playing, onToggle, label, className = '' }: {
  playing: boolean
  onToggle: () => void
  label: string
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggle() }}
      aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
      aria-pressed={!playing}
      className={`glass absolute bottom-4 right-4 z-20 inline-flex size-[52px] items-center justify-center rounded-full text-[var(--color-500)] transition-[opacity,translate,scale,background-color] duration-200 ease-[var(--ease-out-soft)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-500)] ${className}`}
    >
      {playing ? (
        <svg width="17" height="17" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <rect x="2.5" y="1.5" width="3" height="11" rx="1" />
          <rect x="8.5" y="1.5" width="3" height="11" rx="1" />
        </svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d="M3.5 2.1v9.8a.8.8 0 0 0 1.2.7l8-4.9a.8.8 0 0 0 0-1.4l-8-4.9a.8.8 0 0 0-1.2.7Z" />
        </svg>
      )}
    </button>
  )
}
