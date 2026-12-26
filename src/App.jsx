import { useEffect } from 'react'
import { Chapters } from './components/Chapter'
import Header from './components/Header'
import Intro from './components/Intro'
import Skills from './components/Skills'
import AIEnvironment from './components/AIEnvironment'
import Career from './components/Career'
import Projects from './components/Projects'
import MiniProjects from './components/MiniProjects'
import Footer from './components/Footer'
import ProjectDetail from './components/ProjectDetail'
import { projects } from './data/projects'
import { miniProjects } from './data/miniProjects'
import { watchNavigation } from './sectionNavigation'

export default function App() {
  useEffect(watchNavigation, [])

  useEffect(() => {
    const root = document.documentElement
    const pageTransition = document.getElementById('page-transition').sheet
    const navigationKeys = new Set(['Tab', 'Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'])
    const setInput = (mode) => {
      if (root.dataset.input === mode) return
      root.dataset.input = mode
      // Keyboard navigation should not start a cross-document snapshot.
      pageTransition.disabled = mode === 'keyboard'
    }
    const keyboard = (event) => { if (navigationKeys.has(event.key)) setInput('keyboard') }
    const pointer = () => setInput('pointer')
    document.addEventListener('keydown', keyboard, true)
    document.addEventListener('pointerdown', pointer, true)
    document.addEventListener('wheel', pointer, { capture: true, passive: true })
    return () => {
      document.removeEventListener('keydown', keyboard, true)
      document.removeEventListener('pointerdown', pointer, true)
      document.removeEventListener('wheel', pointer, true)
      pageTransition.disabled = false
      delete root.dataset.input
    }
  }, [])

  const [, type, slug] = window.location.pathname.split('/')
  const isProjectRoute = type === 'projects' || type === 'mini-projects'
  const project = isProjectRoute
    ? projects.find((item) => type === 'projects' ? item.slug === slug : item.legacyPath === `/${type}/${slug}`)
      ?? miniProjects.find((item) => item.slug === slug)
    : null
  const isMiniProject = miniProjects.includes(project)

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-ink">
      <a href="#main-content" className="skip-link focus-ring">본문으로 바로가기</a>
      <Header />
      <div className="h-16 bg-white lg:hidden" aria-hidden="true" />
      {project ? (
        <ProjectDetail project={project} backHref={isMiniProject ? '/#mini-projects' : '/#projects'} />
      ) : isProjectRoute ? (
        <main id="main-content" tabIndex={-1} className="flex min-h-[calc(100vh-4rem)] lg:min-h-screen items-center justify-center bg-surface px-5 text-center">
          <div>
            <p className="text-sm font-semibold text-accent">404</p>
            <h1 className="mt-3 text-3xl font-bold text-ink">프로젝트를 찾을 수 없습니다.</h1>
            <a href="/#projects" className="focus-ring mt-7 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">프로젝트 목록으로</a>
          </div>
        </main>
      ) : (
        <Chapters>
          <Intro />
          <Skills />
          <Projects />
          <MiniProjects />
          <Career />
          <AIEnvironment />
        </Chapters>
      )}
      <Footer />
    </div>
  )
}
