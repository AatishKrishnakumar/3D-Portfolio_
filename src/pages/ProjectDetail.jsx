import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  SearchX,
  Sparkles,
} from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { PROJECTS_DATA } from '../data/projects'
import { Reveal } from '../components/Reveal'

/**
 * Project case-study detail route (/projects/:id).
 * Gracefully handles invalid/unknown IDs without crashing.
 */
export default function ProjectDetail() {
  const { id } = useParams()
  const project = PROJECTS_DATA.find((item) => item.id === id)

  if (!project) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center py-20">
        <div className="section-container flex max-w-lg flex-col items-center text-center">
          <div className="glass-card flex h-16 w-16 items-center justify-center rounded-2xl text-accent-cyan">
            <SearchX className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-text-primary">
            Project Not Found
          </h1>
          <p className="mt-3 text-base text-text-secondary">
            We couldn&apos;t find a project matching{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-accent-cyan">
              {id}
            </code>
            . It may have been moved or renamed.
          </p>
          <Link to="/#projects" className="btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>
      </section>
    )
  }

  const githubExternal = project.githubUrl?.startsWith('http')
  const liveExternal = project.liveUrl?.startsWith('http')

  return (
    <article className="py-12 sm:py-16">
      <div className="section-container max-w-4xl">
        {/* Back button */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-surface/60 px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-glow hover:text-accent-cyan"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>

        {/* Header */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-cyan">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Featured Project
              </span>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          {/* Action links */}
          {(liveExternal || githubExternal) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {liveExternal && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {githubExternal && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub Repository
                </a>
              )}
            </div>
          )}
        </Reveal>

        {/* Preview Image */}
        <Reveal delay={0.1} className="mt-10">
          <div className="glass-card overflow-hidden rounded-3xl">
            <img
              src={project.image}
              alt={project.imageAlt || `${project.title} screenshot`}
              className="aspect-video w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Case Study Sections */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.12} className="glass-card rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-text-primary">
              Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.overview}
            </p>
          </Reveal>

          <Reveal delay={0.16} className="glass-card rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-text-primary">
              Problem &amp; Outcome
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.problemOutcome}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="glass-card mt-6 rounded-2xl p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold text-text-primary">
            Key Features
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-border-subtle/70 bg-white/[0.02] p-3.5 text-sm leading-relaxed text-text-secondary"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.24} className="glass-card mt-6 rounded-2xl p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold text-text-primary">
            Technologies Used
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 px-3.5 py-1.5 font-mono text-xs font-medium text-accent-cyan"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  )
}
