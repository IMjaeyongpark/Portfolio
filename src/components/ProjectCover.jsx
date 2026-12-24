import Icon from './Icon'
import ProjectImage from './ProjectImage'
import * as marks from './ProjectIllustrations'

const illustrations = {
  'subway-data-open': marks.Subway,
  'hyper-v-iac': marks.VirtualMachine,
  'gitops-devops': marks.Delivery,
  'public-data-open-api': marks.Power,
  'streaming-partner': marks.Broadcast,
  'national-park-databank': marks.Park,
  'gis-3d-building': marks.Building,
  'career-coach-chatbot': marks.Chat,
}

export default function ProjectCover({ project }) {
  if (project.architecture) {
    return (
      <ProjectImage src={project.architecture} optimizedSrc={project.architectureThumbnail || project.architectureOptimized}
        alt={project.architectureAlt || `${project.title} 아키텍처`}
        width={project.architectureWidth} height={project.architectureHeight}
        pictureClassName="absolute inset-0 block p-3" className="h-full w-full object-contain" />
    )
  }
  const Illustration = illustrations[project.slug]
  return (
    <div className="project-cover absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
      {Illustration ? (
        <svg viewBox="-48 -40 96 80" className="project-mark" fill="currentColor">
          <Illustration />
        </svg>
      ) : (
        <div className="grid justify-items-center gap-3 p-4 text-center text-sm">
          <Icon name={project.cover?.icon ?? 'backend'} size={36} />
          {project.cover?.subtitle}
        </div>
      )}
    </div>
  )
}
