import { skillTone } from '../data/skills'

export default function SkillBadge({ children }) {
  return <span className="skill-badge" data-tone={skillTone(children)}>{children}</span>
}
