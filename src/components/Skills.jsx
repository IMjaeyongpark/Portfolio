import Chapter from './Chapter'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/skills'
import Icon from './Icon'
import Reveal from './Reveal'
import SkillBadge from './SkillBadge'

export default function Skills() {
  return (
    <Chapter id="skills" className="section-space bg-white lg:py-16" aria-labelledby="skills-title">
      <div className="page-container">
        <SectionHeading id="skills" />
        <div className="border-t border-line">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} animate delay={(index % 3) * 30}>
              <article className="grid gap-3 border-b border-line py-4 md:grid-cols-[12.5rem_1fr] md:items-center md:gap-5 lg:grid-cols-[16rem_1fr]">
                <div className="flex items-center gap-2.5">
                  <span className="icon-surface" data-tone={group.tone}>
                    <Icon name={group.icon || 'backend'} size={19} />
                  </span>
                  <h3 className="text-base leading-5 font-semibold text-ink">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">{group.skills.map((skill) => <SkillBadge key={skill}>{skill}</SkillBadge>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  )
}
