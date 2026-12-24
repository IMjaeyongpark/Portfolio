import { sections } from '../data/portfolio'
import Reveal from './Reveal'

export default function SectionHeading({ id }) {
  const { title, description } = sections[id]
  return (
    <>
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      <Reveal animate className="section-copy"><p>{description}</p></Reveal>
    </>
  )
}
