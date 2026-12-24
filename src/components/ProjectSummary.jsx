import ProjectPeriod from './ProjectPeriod'
import ProjectOutcome from './ProjectOutcome'
import SkillBadge from './SkillBadge'
import Icon from './Icon'

export function ProjectSummary({ project, detailHref, skillLimit }) {
  const detail = !detailHref
  const skills = project.skills ?? []
  const shown = skills.slice(0, skillLimit)
  const remaining = skills.length - shown.length
  const status = project.status !== project.experience && project.status

  return (
    <>
      <div className="project-meta">
        {(project.experience || status) && (
          <span className="project-context">
            {project.experience && <span className="experience-badge">{project.experience}</span>}
            {status && <span className="text-muted">{status}</span>}
          </span>
        )}
        <ProjectPeriod period={project.period} maintenancePeriod={project.maintenancePeriod} align={detail ? 'left' : 'right'} />
      </div>
      <div className={detail ? 'pt-4' : 'pt-3'}>
        {detail ? (
          <h1 id="project-detail-title" className="max-w-4xl text-3xl leading-tight font-bold tracking-[-0.03em] text-ink sm:text-5xl">{project.title}</h1>
        ) : (
          <h3 className="text-[1.375rem] leading-snug font-semibold tracking-[-0.025em] text-ink">
            <a href={detailHref} className="focus-ring after:absolute after:inset-0 after:z-10 after:rounded-xl" aria-label={`${project.title} 상세 페이지로 이동`}>
              {project.title}
            </a>
          </h3>
        )}
        <p className={detail ? 'mt-5 max-w-[70ch] text-base leading-8 text-muted sm:text-lg' : 'mt-2 text-[15px] leading-7 text-muted'}>
          {project.description}
        </p>
      </div>
      <ProjectOutcome outcome={project.outcome} className={detail ? 'mt-6 max-w-2xl' : ''} />
      {shown.length > 0 && (
        <div className="project-tags">
          {shown.map((skill, index) => remaining && index === shown.length - 1 ? (
            <span key={skill} className="inline-flex items-start gap-1.5">
              <SkillBadge>{skill}</SkillBadge>
              <SkillBadge>+{remaining}</SkillBadge>
            </span>
          ) : <SkillBadge key={skill}>{skill}</SkillBadge>)}
        </div>
      )}
    </>
  )
}

export function ProjectLinks({ project, detailHref }) {
  const links = (project.links ?? (project.github ? [{ label: 'GitHub', url: project.github }] : []))
    .filter(link => link.url && link.available !== false)
  if (!links.length) {
    if (!detailHref) return null
    const troubleshooting = project.troubleshooting?.length > 0
    if (!troubleshooting && !project.architecture) return null
    const label = troubleshooting ? '트러블슈팅 보기' : '아키텍처 보기'
    return (
      <a href={`${detailHref}#detail-${troubleshooting ? 'troubleshooting' : 'architecture'}`} className="focus-ring text-link" aria-label={`${project.title} ${label}`}>
        {label}<Icon name="arrow" size={15} />
      </a>
    )
  }
  return (
    <div className={detailHref ? 'flex min-w-0 flex-wrap gap-x-4' : 'mt-6 flex flex-wrap gap-3'}>
      {(detailHref ? links.slice(0, 2) : links).map(link => (
        <a key={link.url} href={link.url} target="_blank" rel="noreferrer"
          className={detailHref ? 'focus-ring text-link' : 'focus-ring button-secondary pressable'}>
          {link.label}<Icon name="external" size={14} /><span className="sr-only"> (새 탭에서 열기)</span>
        </a>
      ))}
    </div>
  )
}
