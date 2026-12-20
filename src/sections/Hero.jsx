import { Suspense, lazy } from 'react'
import { motion } from 'motion/react'
import { ArrowDownRight, Download, Sparkles } from 'lucide-react'
import { HERO_DATA } from '../data/hero'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { useCanRender3D } from '../hooks/useCanRender3D'
import { Hero2DFallback } from '../three/Hero2DFallback'

// Lazy-load the 3D bundle so hero text, buttons, and 2D fallback render immediately
const LazyScene = lazy(() => import('../three/Scene'))

/**
 * Hero section featuring:
 * - Immediate text & CTA rendering (no blocking on 3D)
 * - Entrance animations with Motion (disabled when prefers-reduced-motion is on)
 * - Container #hero-visual mounting lazy 3D workspace or 2D fallback
 */
export function Hero() {
  const { canRender3D, reducedMotion } = useCanRender3D(768)

  const handleNavigateSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  const getMotionProps = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4.25rem)] items-center overflow-hidden py-14 sm:py-20"
    >
      {/* Animated background ambient shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute top-12 left-[-8%] h-72 w-72 rounded-full bg-accent-blue/18 blur-[100px] sm:h-96 sm:w-96 ${
            reducedMotion ? '' : 'animate-float-slow'
          }`}
        />
        <div
          className={`absolute right-[-6%] bottom-8 h-72 w-72 rounded-full bg-accent-purple/18 blur-[100px] sm:h-96 sm:w-96 ${
            reducedMotion ? '' : 'animate-float-reverse'
          }`}
        />
        <div className="bg-grid-pattern absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_40%,transparent_100%)]" />
      </div>

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* Left Column: Text & CTAs */}
        <div className="flex flex-col items-start">
          <motion.span
            {...getMotionProps(0.05)}
            className="glass-card mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-accent-cyan"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {HERO_DATA.statusBadge}
          </motion.span>

          <motion.p
            {...getMotionProps(0.1)}
            className="font-mono text-sm font-medium tracking-wide text-text-muted"
          >
            {HERO_DATA.greeting}
          </motion.p>

          <motion.h1
            {...getMotionProps(0.15)}
            className="mt-2 text-4xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-[3.5rem]"
          >
            <span className="text-gradient">{HERO_DATA.name}</span>
          </motion.h1>

          <motion.p
            {...getMotionProps(0.22)}
            className="mt-3 font-display text-xl font-semibold text-text-primary sm:text-2xl"
          >
            {HERO_DATA.role}
          </motion.p>

          <motion.p
            {...getMotionProps(0.28)}
            className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-[1.05rem]"
          >
            {HERO_DATA.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...getMotionProps(0.35)}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href={HERO_DATA.primaryCta.href}
              onClick={(event) => {
                event.preventDefault()
                handleNavigateSection(HERO_DATA.primaryCta.targetId)
              }}
              className="btn-primary w-full sm:w-auto"
            >
              {HERO_DATA.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={HERO_DATA.secondaryCta.href}
              download="Aatish-Krishnakumar-Resume.pdf"
              className="btn-secondary w-full sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {HERO_DATA.secondaryCta.label}
            </a>
          </motion.div>

          {/* Quick highlight strip */}
          <motion.dl
            {...getMotionProps(0.42)}
            className="mt-10 grid w-full max-w-lg grid-cols-1 gap-3 border-t border-border-subtle pt-6 sm:grid-cols-3"
          >
            {HERO_DATA.highlights.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-text-primary">
                  {item.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right Column: Hero Visual container (3D mounted lazily with 2D fallback) */}
        <motion.div
          {...getMotionProps(0.2)}
          id="hero-visual"
          className="relative w-full min-h-[20rem] sm:min-h-[25rem] lg:min-h-[28rem]"
        >
          {canRender3D ? (
            <ErrorBoundary fallback={<Hero2DFallback />}>
              <Suspense fallback={<Hero2DFallback />}>
                <LazyScene onNavigateSection={handleNavigateSection} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <Hero2DFallback />
          )}
        </motion.div>
      </div>
    </section>
  )
}
