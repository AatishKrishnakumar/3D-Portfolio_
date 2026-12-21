import { PROJECTS_DATA } from '../data/projects'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'

/**
 * Projects section rendering the portfolio projects in a responsive grid.
 * Featured project (Mobile Store) spans larger on desktop.
 */
export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          subtitle="Four hands-on web projects covering responsive UI design, React API integration, CRUD workflows, DOM manipulation, and interactive CSS motion."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {PROJECTS_DATA.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.06}
              className={project.featured ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
