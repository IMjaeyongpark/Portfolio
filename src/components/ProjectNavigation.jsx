import { useLayoutEffect, useRef, useState } from 'react'
import { alignInitialAnchor, isNavigating, navigateSection } from '../sectionNavigation'

export default function ProjectNavigation({ sections }) {
  const navRef = useRef(null)
  const [activeId, setActiveId] = useState(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    const active = nav.querySelector('[aria-current]')
    if (!active) return
    const position = () => {
      nav.toggleAttribute('data-single-row', nav.firstElementChild.offsetHeight === active.offsetHeight)
      nav.style.setProperty('--tab-left', active.offsetLeft + 'px')
      nav.style.setProperty('--tab-width', active.offsetWidth)
    }
    const observer = new ResizeObserver(position)
    observer.observe(nav)
    observer.observe(active)
    position()
    return () => observer.disconnect()
  }, [activeId])

  useLayoutEffect(() => {
    const nav = navRef.current
    const article = nav.closest('article')
    const targets = sections.map(({ id }) => document.getElementById(id))
    let inset = 0
    let frame

    function update() {
      frame = null
      if (isNavigating()) return
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      // A short page can have multiple anchors at the same final scroll
      // position. Keep the requested heading selected while it is in view.
      const linked = atBottom && targets.find(target =>
        target.id === window.location.hash.slice(1) && target.getBoundingClientRect().top >= inset - 1)
      const current = atBottom
        ? linked || targets.at(-1)
        : targets.findLast(target => target.getBoundingClientRect().top <= inset + 48)
      setActiveId(current?.id ?? null)
    }

    function onScroll() {
      if (frame == null) frame = requestAnimationFrame(update)
    }

    function measure() {
      // The sticky contents can wrap to two rows on smaller laptops.
      const style = getComputedStyle(nav)
      inset = style.position === 'sticky'
        ? parseFloat(style.top) + nav.offsetHeight
        : document.querySelector('.site-header')?.offsetHeight ?? 0
      article.style.setProperty('--detail-inset', `${inset}px`)
      update()
    }

    measure()
    const linked = targets.find(target => target.id === window.location.hash.slice(1))
    const clearAnchor = alignInitialAnchor(linked)
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    observer.observe(article)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)
    window.addEventListener('resize', measure)
    return () => {
      clearAnchor?.()
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onScroll)
      window.removeEventListener('resize', measure)
      article.style.removeProperty('--detail-inset')
    }
  }, [sections])

  return (
    <nav ref={navRef} aria-label="프로젝트 상세 목차" className="detail-nav border-b border-line bg-panel md:sticky md:top-16 md:z-30 lg:top-0">
      <div className="page-container flex flex-wrap gap-x-5 sm:gap-x-7">
        {sections.map(({ id, title }) => (
          <a key={id} href={`#${id}`} className="focus-ring text-link" aria-current={activeId === id ? 'location' : undefined}
            onClick={event => {
              navigateSection(event)
              // Two anchors near the footer may share a single scroll position.
              if (event.defaultPrevented) setActiveId(id)
            }}>
            {title}
          </a>
        ))}
      </div>
    </nav>
  )
}
