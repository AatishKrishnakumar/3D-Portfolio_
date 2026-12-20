import { ABOUT_DATA } from '../data/about'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SkillIcon } from '../components/SkillIcon'

/**
 * About section with bio copy on the left and a glass quick-facts card on the right.
 */
export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading eyebrow={ABOUT_DATA.eyebrow} title={ABOUT_DATA.heading} />

        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Narrative Bio */}
          <Reveal className="space-y-4">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-text-secondary sm:text-[1.05rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="glass-card mt-6 rounded-2xl border-l-4 border-l-accent-cyan p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-cyan">
                What I&apos;m Looking For Next
              </p>
              <p className="mt-2 text-sm leading-relaxed text-text-primary sm:text-base">
                {ABOUT_DATA.lookingFor}
              </p>
            </div>
          </Reveal>

          {/* Glass Quick-Facts Card */}
          <Reveal delay={0.12}>
            <aside
              className="glass-card-strong rounded-2xl p-6 sm:p-7"
              aria-label="Quick facts about Aatish Krishnakumar"
            >
              <h3 className="font-display text-lg font-bold text-text-primary">
                Quick Facts
              </h3>
              <ul className="mt-5 space-y-4">
                {ABOUT_DATA.quickFacts.map((fact) => (
                  <li key={fact.label} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-accent-cyan/10 text-accent-cyan">
                      <SkillIcon name={fact.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                        {fact.label}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium text-text-primary">
                          {fact.value}
                        </p>
                        {fact.badge && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            </span>
                            {fact.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
