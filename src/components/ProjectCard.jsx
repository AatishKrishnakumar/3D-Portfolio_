import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Responsive glass ProjectCard with CSS/Motion-only 3D tilt hover effect.
 * Featured cards span larger on desktop grids and highlight key projects.
 */
export function ProjectCard({ project }) {
  const reducedMotion = useReducedMotion()
  const cardRef = useRef(null)

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const springConfig = { stiffness: 220, damping: 24 }
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), springConfig)

  const handleMouseMove = (event) => {
    if (reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width)
    mouseY.set((event.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  const isFeatured = Boolean(project.featured)
  const githubExternal = project.githubUrl?.startsWith('http')
  const liveExternal = project.liveUrl?.startsWith('http')

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      className={`glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-border-glow ${
        isFeatured ? 'md:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Screenshot preview */}
      <div
        className={`relative overflow-hidden bg-bg-secondary ${
          isFeatured ? 'lg:w-[52%] aspect-video lg:aspect-auto' : 'aspect-video'
        }`}
      >
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} project preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        {isFeatured && (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/40 bg-bg-primary/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-cyan backdrop-blur-md">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between gap-5 p-6 ${
          isFeatured ? 'lg:w-[48%] lg:p-7' : ''
        }`}
      >
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-text-muted">
            {project.category}
          </p>
          <h3 className="mt-1.5 text-xl font-bold text-text-primary sm:text-2xl">
            <Link
              to={`/projects/${project.id}`}
              className="transition-colors hover:text-accent-cyan focus:outline-none focus-visible:text-accent-cyan"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
            {project.shortDescription}
          </p>
          <p className="mt-3 border-l-2 border-accent-cyan/50 pl-3 text-xs leading-relaxed text-text-muted">
            {project.problemOutcome}
          </p>

          {/* Tech badges */}
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border-subtle bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-text-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-3.5 py-2 text-xs font-semibold text-accent-cyan transition-colors hover:bg-accent-cyan/20"
          >
            Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {githubExternal && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-surface/60 px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-border-glow hover:text-text-primary"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {liveExternal && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-surface/60 px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-border-glow hover:text-text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
