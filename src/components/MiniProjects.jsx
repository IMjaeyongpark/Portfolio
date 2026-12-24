import { miniProjects } from '../data/miniProjects'
import ProjectList from './ProjectList'

export default function MiniProjects() {
  return <ProjectList id="mini-projects" projects={miniProjects} compact />
}
