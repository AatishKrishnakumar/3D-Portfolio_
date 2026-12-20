import { Briefcase, GraduationCap } from 'lucide-react'
import { EXPERIENCE_DATA } from '../data/experience'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

/**
 * Education & Experience vertical timeline (stacks cleanly as cards on mobile).
 * Displays Luminar Technolab strictly as "Ongoing" with a pulsing indicator.
 */
export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow={EXPERIENCE_DATA.eyebrow}
          title={EXPERIENCE_DATA.heading}
          subtitle={EXPERIENCE_DATA.subtitle}
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical timeline spine (hidden on very small widths for card clarity) */}
          <div
            className="absolute top-2 bottom-2 left-5 hidden w-px bg-gradient-to-b from-accent-cyan/70 via-accent-purple/60 to-transparent sm:block"
            aria-hidden="true"
          />

          <ol className="space-y-6">
            {EXPERIENCE_DATA.items.map((item, index) => {
              const Icon = item.ongoing ? Briefcase : GraduationCap
              return (
                <li key={item.id} className="relative sm:pl-14">
                  {/* Timeline node icon */}
                  <span
                    className={`absolute top-6 left-0 hidden h-10 w-10 items-center justify-center rounded-xl border sm:flex ${
                      item.ongoing
                        ? 'border-emerald-400/50 bg-emerald-400/12 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.28)]'
                        : 'border-accent-purple/45 bg-accent-purple/12 text-purple-300'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <Reveal delay={index * 0.1}>
                    <article className="glass-card rounded-2xl p-6 transition-colors duration-300 hover:border-border-glow sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-white/[0.04] text-accent-cyan sm:hidden">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-cyan">
                            {item.type}
                          </span>
                        </div>

                        {item.ongoing ? (
                          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                            <span className="relative flex h-2 w-2" aria-hidden="true">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            {item.status}
                          </span>
                        ) : (
                          <span className="rounded-full border border-border-subtle bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-text-muted">
                            {item.period}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent-purple">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                        {item.description}
                      </p>

                      {item.highlights?.length > 0 && (
                        <ul className="mt-4 space-y-1.5 border-t border-border-subtle/70 pt-4">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary sm:text-sm"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
