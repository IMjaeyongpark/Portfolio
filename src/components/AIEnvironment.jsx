import Chapter from './Chapter'
import SectionHeading from './SectionHeading'
import { useState } from 'react'
import { aiEnvironment as data } from '../data/aiEnvironment'
import Icon from './Icon'
import Reveal from './Reveal'
import SkillBadge from './SkillBadge'

function TemplateSource({ source }) {
  return (
    <a href={source.href} target="_blank" rel="noreferrer" className="focus-ring text-link text-accent hover:underline">
      {source.label}<Icon name="external" size={14} />
      <span className="sr-only"> (GitHub에서 새 탭으로 열기)</span>
    </a>
  )
}

export default function AIEnvironment() {
  const [activeId, setActiveId] = useState(data.workflows[0].id)
  const active = data.workflows.find((item) => item.id === activeId)

  return (
    <Chapter id="ai-environment" className="section-space bg-white" aria-labelledby="ai-environment-title">
      <div className="page-container">
        <SectionHeading id="ai-environment" />
        <Reveal animate>
          <div className="grid gap-6 border-t border-line py-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="experience-badge">{data.name}</p>
              <h3 className="mt-2 whitespace-pre-line text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">{data.headline}</h3>
            </div>
            <div>
              <p className="text-base leading-7 text-muted">{data.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{data.tags.map((tag) => <SkillBadge key={tag}>{tag}</SkillBadge>)}</div>
              <a href={data.github} target="_blank" rel="noreferrer" className="focus-ring text-link mt-3">{data.linkLabel}<Icon name="external" size={14} /><span className="sr-only"> (새 탭에서 열기)</span></a>
            </div>
          </div>
        </Reveal>
        <details className="ai-details group border-y border-line">
          <summary className="focus-ring flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {data.detailsLabel}<Icon name="chevron" size={20} className="shrink-0 group-open:rotate-180" />
          </summary>
          <div className="pb-8">
            <div className="pt-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4">
                <h3 className="text-lg font-semibold text-ink">{data.flowTitle}</h3>
                <TemplateSource source={data.flowSource} />
              </div>
              <ol className="mt-5 grid gap-6 md:grid-cols-2">
                {data.flow.map((step, index) => <li key={step.title} className="flex gap-3"><span className="flex size-7 shrink-0 items-center justify-center text-sm font-semibold tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span><div><p className="text-base font-semibold text-ink">{step.title}</p><p className="mt-1 text-sm leading-6 text-muted">{step.description}</p></div></li>)}
              </ol>
            </div>
            <Reveal className="mt-10"><h3 className="text-lg font-semibold text-ink">{data.structureTitle}</h3></Reveal>
            <div className="mt-5 grid gap-x-10 md:grid-cols-2">
              {data.structure.map((item) => (
                <Reveal key={item.title} animate className="h-full">
                  <article className="h-full border-t border-line py-6">
                    <h4 className="flex items-center gap-3 font-semibold text-ink"><Icon name={item.icon} size={20} className="shrink-0 text-accent" />{item.title}</h4>
                    <p className="mt-3 text-base leading-7 text-muted">{item.description}</p>
                    <TemplateSource source={item.source} />
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal animate className="mt-8">
              <div className="border-t border-line pt-8">
                <div className="flex flex-wrap items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold text-ink">{data.workflowTitle}</h3>
                  <TemplateSource source={data.workflowSource} />
                </div>
                <p className="mt-2 text-base leading-7 text-muted">{data.workflowDescription}</p>
                <div className="segmented-control mt-5" role="group" aria-label={data.workflowTitle}>
                  {data.workflows.map((workflow) => <button key={workflow.id} type="button" aria-pressed={activeId === workflow.id} aria-controls="ai-workflow-content" onClick={() => setActiveId(workflow.id)} className="focus-ring">{workflow.label}</button>)}
                </div>
                <div id="ai-workflow-content" aria-live="polite" aria-atomic="true" className="mt-5">
                  <p className="text-base leading-7 text-ink">{active.description}</p>
                  <ol className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                    {active.steps.map((step, index) => <li key={step} className="flex items-center gap-3 py-1"><span className="text-sm leading-6 font-medium text-ink"><span className="mr-2 tabular-nums text-accent">{index + 1}.</span>{step}</span>{index < active.steps.length - 1 && <Icon name="arrow" size={14} className="hidden shrink-0 text-muted sm:block" />}</li>)}
                  </ol>
                  {active.note && <p className="mt-4 text-sm leading-6 text-muted">{active.note}</p>}
                </div>
              </div>
            </Reveal>
          </div>
        </details>
      </div>
    </Chapter>
  )
}
