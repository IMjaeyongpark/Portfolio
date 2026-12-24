import { useLayoutEffect, useRef } from 'react'
import Chapter from './Chapter'
import SectionHeading from './SectionHeading'
import { careerItems } from '../data/career'
import Icon from './Icon'
import Reveal from './Reveal'
import ProjectPeriod from './ProjectPeriod'

export default function Career() {
  const heading = useRef(null)

  useLayoutEffect(() => {
    const element = heading.current
    // Keep the company aligned with the first entry even if the intro wraps.
    const observer = new ResizeObserver(() => {
      element.parentElement.style.setProperty('--career-heading', `${element.offsetHeight}px`)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Chapter id="career" className="section-space bg-surface" aria-labelledby="career-title">
      <div className="page-container">
        <div ref={heading} className="career-heading border-b border-line">
          <SectionHeading id="career" />
        </div>

        <div className="space-y-6">
          {careerItems.map((career) => (
            <Reveal key={`${career.organization}-${career.period}`}>
              <article className="grid gap-8 pt-8 lg:grid-cols-[minmax(15rem,26%)_1fr] lg:gap-12 xl:gap-16">
                <Reveal animate className="career-profile">
                  <div className="flex items-start gap-3">
                    <span className="icon-surface"><Icon name="briefcase" size={18} /></span>
                    <h3 className="pt-0.5 text-xl leading-7 font-bold tracking-[-0.025em] text-ink">{career.organization}</h3>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-accent">{career.role}</p>
                  <p className="mt-2 text-sm tabular-nums text-muted">{career.period}</p>
                  <p className="mt-5 text-base leading-7 text-muted">{career.summary}</p>
                </Reveal>

                <ol className="career-timeline relative space-y-8 border-l border-line pl-6">
                  {career.experiences.map((experience) => (
                    <li key={`${experience.title}-${experience.period}`} className="relative">
                      <span className="absolute top-1.5 -left-[1.78rem] size-2.5 rounded-full border-2 border-surface bg-primary ring-1 ring-accent/50" />
                      <Reveal animate>
                        <div className="text-sm font-medium"><ProjectPeriod period={experience.period} maintenancePeriod={experience.maintenancePeriod} /></div>
                        <h4 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-ink">
                          <a href={experience.href} className="focus-ring hover:text-accent">
                            {experience.title}<Icon name="diagonal" size={17} className="ml-1 inline-block text-accent" />
                          </a>
                        </h4>
                        <p className="mt-2 text-base leading-7 text-muted">{experience.description}</p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  )
}
