import Chapter from './Chapter'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function ProjectList({ id, projects, compact = false }) {
  const threeColumns = compact && projects.length >= 3
  return (
    <Chapter id={id} className={`section-space ${compact ? 'bg-panel' : 'bg-surface'}`} aria-labelledby={`${id}-title`}>
      <div className="page-container">
        <SectionHeading id={id} />
        <div className={`project-grid grid grid-cols-1 gap-6 md:grid-cols-2 ${compact ? 'compact' : ''} ${threeColumns ? 'lg:grid-cols-3' : ''}`}>
          {projects.map((project, index) => (
            <Reveal key={project.slug} animate delay={(index % (threeColumns ? 3 : 2)) * 30} className="h-full min-w-0">
              <ProjectCard project={project} basePath={id} compact={compact} />
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  )
}
