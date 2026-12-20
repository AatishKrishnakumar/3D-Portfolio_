import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SKILL_CATEGORIES, SKILLS_DATA } from '../data/skills'
import { SectionHeading } from '../components/SectionHeading'
import { SkillIcon } from '../components/SkillIcon'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Interactive Skills section with category tabs and glass cards.
 * No fake percentage bars — focuses honestly on tools and technologies used.
 */
export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all')
  const reducedMotion = useReducedMotion()

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory)

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Tools"
          subtitle="Technologies I work with across frontend interfaces, backend APIs, databases, and developer tooling."
        />

        {/* Category filter tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative rounded-xl border px-4 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? 'border-accent-cyan/60 bg-accent-cyan/15 text-accent-cyan shadow-sm shadow-accent-cyan/20'
                    : 'border-border-subtle bg-bg-surface/50 text-text-secondary hover:border-border-glow hover:text-text-primary'
                }`}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Interactive glass skill cards grid */}
        <motion.div
          layout={!reducedMotion}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          role="tabpanel"
          aria-label={`${activeCategory} skills`}
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.article
                key={skill.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="glass-card group relative flex items-start gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-border-glow"
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110"
                  style={{ color: skill.accent }}
                >
                  <SkillIcon name={skill.icon} className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-text-primary">
                      {skill.name}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      {skill.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {skill.tagline}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
