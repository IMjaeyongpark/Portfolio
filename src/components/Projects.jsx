import { projects } from '../data/projects'
import ProjectList from './ProjectList'

export default function Projects() {
  return <ProjectList id="projects" projects={projects} />
}
