import Icon from './Icon'
import ProjectCover from './ProjectCover'
import { ProjectSummary, ProjectLinks } from './ProjectSummary'

export default function ProjectCard({ project, basePath = 'projects', compact }) {
  const detailHref = `/${basePath}/${project.slug}`
  return (
    <article className="card project-card relative flex h-full flex-col overflow-hidden">
      <div className={`project-visual relative shrink-0 ${project.architecture ? 'project-architecture' : ''}`}>
        <ProjectCover project={project} />
      </div>
      <div className="project-body flex min-w-0 flex-1 flex-col break-keep p-5 [overflow-wrap:anywhere] sm:p-6">
        <ProjectSummary project={project} detailHref={detailHref} skillLimit={compact ? 3 : 4} />
        <div className="project-actions pointer-events-none relative z-20 mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 [&_a]:pointer-events-auto">
          <ProjectLinks project={project} detailHref={detailHref} />
          <span aria-hidden="true" className="project-open-icon ml-auto flex h-10 shrink-0 items-center">
            <Icon name="arrow" size={20} />
          </span>
        </div>
      </div>
    </article>
  )
}
