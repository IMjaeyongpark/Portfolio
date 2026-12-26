import { useEffect } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import { ProjectSummary, ProjectLinks } from './ProjectSummary'
import ProjectImage from './ProjectImage'
import DiagramViewer from './DiagramViewer'
import ProjectEvidence from './ProjectEvidence'
import ProjectNavigation from './ProjectNavigation'

function DetailSection({ id, title, children }) {
  return (
    <section id={id} className="detail-section border-t border-line py-8 lg:py-10">
      <Reveal animate className="grid gap-4 sm:grid-cols-[9rem_1fr] sm:gap-8 lg:grid-cols-[13rem_1fr]">
        <h2 className="text-[1.375rem] leading-snug font-bold tracking-[-0.025em] text-ink">{title}</h2>
        <div className="detail-copy min-w-0 max-w-[70ch] break-keep text-base leading-8 text-muted [overflow-wrap:anywhere]">{children}</div>
      </Reveal>
    </section>
  )
}

export default function ProjectDetail({ project, backHref = '/#projects' }) {
  const architectureAlt = project.architectureAlt || `${project.title} 아키텍처`
  const evidence = (project.evidence ?? []).filter((source) => source.available !== false)
  const hasEvidence = evidence.length > 0 || project.versionInfo?.length > 0
  const caseSections = [
    { key: 'challenges', title: '해결 과제', problemLabel: '과제', solutionLabel: '접근 방법', problemClass: 'text-muted', items: project.challenges },
    { key: 'troubleshooting', title: '트러블슈팅', problemLabel: '발생한 문제', solutionLabel: '해결 방법', problemClass: 'text-ink', items: project.troubleshooting },
  ].filter((section) => section.items?.length > 0)
  const summarySections = [
    { key: 'achievements', title: '성과', items: project.achievements },
    { key: 'improvements', title: '한계·개선 계획', items: project.improvements },
  ].filter((section) => section.items?.length > 0)
  const sections = [
    ...(project.purpose ? [{ id: 'detail-purpose', title: '프로젝트 목적' }] : []),
    ...(project.role?.length ? [{ id: 'detail-role', title: '담당 역할' }] : []),
    ...(project.architecture || project.images?.length ? [{ id: 'detail-architecture', title: project.architecture ? '아키텍처' : '프로젝트 이미지' }] : []),
    ...(project.details?.length ? [{ id: 'detail-implementation', title: '주요 구현' }] : []),
    ...caseSections.map((section) => ({ id: `detail-${section.key}`, title: section.title })),
    ...summarySections.map((section) => ({ id: `detail-${section.key}`, title: section.title })),
    ...(hasEvidence ? [{ id: 'detail-evidence', title: '코드·설정 자료' }] : []),
  ]

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${project.title} | Portfolio`
    return () => { document.title = previousTitle }
  }, [project.title])

  return (
    <main id="main-content" tabIndex={-1} className="min-h-[calc(100vh-4rem)] lg:min-h-screen bg-white">
      <article aria-labelledby="project-detail-title">
        <header className="detail-header border-b border-line bg-surface">
          <div className="page-container break-keep pt-6 pb-10 [overflow-wrap:anywhere] sm:pt-8 sm:pb-14">
            <Reveal><a href={backHref} className="focus-ring text-link"><Icon name="arrow" size={16} className="rotate-180" /> 프로젝트 목록</a></Reveal>
            <Reveal className="detail-intro mt-7">
              <ProjectSummary project={project} />
              <ProjectLinks project={project} />
            </Reveal>
          </div>
        </header>

        <ProjectNavigation sections={sections} />

        <div className="page-container pb-12 sm:pb-16">
          <div className="detail-sections">
            {project.purpose && <DetailSection id="detail-purpose" title="프로젝트 목적"><p>{project.purpose}</p></DetailSection>}
            {project.role?.length > 0 && (
              <DetailSection id="detail-role" title="담당 역할">
                <dl className="detail-roles space-y-4">
                  {project.role.map(role => {
                    const split = role.indexOf(' — ')
                    return (
                      <div key={role}>
                        <dt className="font-semibold text-ink">{split < 0 ? role : role.slice(0, split)}</dt>
                        {split >= 0 && <dd>{role.slice(split + 3)}</dd>}
                      </div>
                    )
                  })}
                </dl>
              </DetailSection>
            )}
            {(project.architecture || project.images?.length > 0) && (
              <section id="detail-architecture" className="detail-section border-t border-line py-8 lg:py-10" aria-labelledby="architecture-title">
                <Reveal animate>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h2 id="architecture-title" className="text-[1.375rem] font-bold tracking-[-0.025em] text-ink">
                      {project.architecture ? '아키텍처' : '프로젝트 이미지'}
                    </h2>
                    {project.architecture && (
                      <a href={project.architecture} target="_blank" rel="noreferrer" className="focus-ring text-link">
                        원본 보기<Icon name="external" size={14} /><span className="sr-only"> (새 탭에서 열기)</span>
                      </a>
                    )}
                  </div>
                  {project.architecture && (
                    <figure className="card overflow-hidden">
                      <DiagramViewer src={project.architecture} alt={architectureAlt}>
                        <ProjectImage src={project.architecture} optimizedSrc={project.architectureOptimized}
                          alt={architectureAlt} width={project.architectureWidth} height={project.architectureHeight} />
                      </DiagramViewer>
                    </figure>
                  )}
                  {project.images?.length > 0 && (
                    <div className="mt-5 grid gap-5 md:grid-cols-2">
                      {project.images.map((image, index) => {
                        const alt = image.alt || `${project.title} 프로젝트 이미지 ${index + 1}`
                        return (
                          <figure key={image.src} className={`card overflow-hidden ${project.images.length % 2 === 1 && index === 0 ? 'md:col-span-2' : ''}`}>
                            <DiagramViewer src={image.src} alt={alt}>
                              <img src={image.src} alt={alt} width={image.width} height={image.height} className="h-auto w-full object-contain" loading="lazy" decoding="async" />
                            </DiagramViewer>
                            {image.caption && <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">{image.caption}</figcaption>}
                          </figure>
                        )
                      })}
                    </div>
                  )}
                </Reveal>
              </section>
            )}
            {project.details?.length > 0 && <DetailSection id="detail-implementation" title="주요 구현">
              {project.workflow?.length > 0 && (
                <ol aria-label="구현 흐름" className="implementation-flow mb-7" style={{ '--steps': project.workflow.length }}>
                  {project.workflow.map((step, index) => (
                    <li key={step} className="text-sm leading-6 font-semibold text-ink">
                      <span aria-hidden="true" className="text-accent tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              )}
              <ul className="space-y-7">{project.details.map((item) => {
                const { title, text, sources = [] } = typeof item === 'string' ? { text: item } : item
                const references = sources.map(id => evidence.find(source => source.id === id)).filter(Boolean)
                return (
                  <li key={text} className="flex gap-3">
                    {!title && <span className="mt-3.5 size-1 shrink-0 rounded-full bg-accent" />}
                    <div className="min-w-0">
                      {title && <h3 className="mb-1.5 text-lg font-semibold tracking-[-0.02em] text-ink">{title}</h3>}
                      <p>{text.split(/(파이프라인|Jenkinsfile)/g).map((part, index) =>
                        /^(파이프라인|Jenkinsfile)$/.test(part) ? <strong key={index} className="font-semibold text-ink">{part}</strong> : part
                      )}</p>
                      {references.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-x-5">
                          {references.map(source => (
                            <a key={source.id} href={source.url} target="_blank" rel="noreferrer" className="focus-ring text-link underline decoration-line hover:decoration-current">
                              {source.shortLabel || source.label}<Icon name="external" size={13} className="shrink-0" /><span className="sr-only"> (새 탭에서 열기)</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}</ul>
            </DetailSection>}
            {caseSections.map((section) => (
              <DetailSection key={section.key} id={`detail-${section.key}`} title={section.title}>
                <div className="divide-y divide-line">
                  {section.items.map((item, index) => (
                    <div key={`${item.problem}-${index}`} className="py-7 first:pt-0 last:pb-0">
                      {item.title && <h3 className="mb-5 text-lg font-bold tracking-[-0.02em] text-ink">{item.title}</h3>}
                      <dl className="detail-case space-y-5">
                        <div><dt className={section.problemClass}>{section.problemLabel}</dt><dd>{item.problem}</dd></div>
                        {item.cause && <div><dt className="text-ink">원인</dt><dd>{item.cause}</dd></div>}
                        <div><dt className="text-accent">{section.solutionLabel}</dt><dd>{item.solution}</dd></div>
                        {item.result && <div><dt className="text-ink">결과</dt><dd className="font-semibold text-ink">{item.result}</dd></div>}
                      </dl>
                    </div>
                  ))}
                </div>
              </DetailSection>
            ))}
            {summarySections.map((section) => (
              <DetailSection key={section.key} id={`detail-${section.key}`} title={section.title}>
                {section.note && <p className="mb-4 text-muted">{section.note}</p>}
                <ul className="space-y-3">{section.items.map((item) => <li key={item} className="flex gap-3"><span className="mt-3.5 size-1 shrink-0 rounded-full bg-accent" />{item}</li>)}</ul>
              </DetailSection>
            ))}
            {hasEvidence && (
              <DetailSection id="detail-evidence" title="코드·설정 자료">
                <ProjectEvidence project={project} sources={evidence} />
              </DetailSection>
            )}
          </div>

          {project.video?.youtubeId && <Reveal animate><section className="mt-10" aria-labelledby="project-video-title"><div className="mb-4 flex items-end justify-between gap-4"><h2 id="project-video-title" className="text-lg font-semibold text-ink">프로젝트 영상</h2><span className="text-sm text-muted">YouTube</span></div><div className="aspect-video overflow-hidden rounded-xl border border-line bg-ink"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${project.video.youtubeId}`} title={project.video.title || `${project.title} 소개 영상`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></section></Reveal>}
        </div>
      </article>
    </main>
  )
}
