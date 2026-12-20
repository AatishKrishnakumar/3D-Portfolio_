import { Reveal } from './Reveal'

/**
 * Consistent accessible section header (eyebrow + h2 + optional subtitle).
 */
export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'

  return (
    <Reveal className={`mb-10 sm:mb-12 ${alignClass}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
          <span className="h-px w-6 bg-accent-cyan/70" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
