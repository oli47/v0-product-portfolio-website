/** The id a section's badge gives it, for anchors: 'Problem' → 'problem'. */
export function sectionId(badge: string) {
  return badge.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

interface SectionBadgeProps {
  children: React.ReactNode
  className?: string
  /** Where this section sits in a short case study, drawn as a 2x2 grid that
   *  fills one square per section: `index` of `total`, 1-based. */
  step?: { index: number; total: number }
  large?: boolean
}

export function SectionBadge({ children, className, large }: SectionBadgeProps) {
  return (
    <h2 className={`mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:mb-10${className ? ` ${className}` : ''}`}>
      <span className={`${large ? 'text-headline' : 'text-title'} text-[var(--color-500)]`}>{children}</span>
    </h2>
  )
}
