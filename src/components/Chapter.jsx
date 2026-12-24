import { useLayoutEffect, useRef } from 'react'
import { watchChapterScroll } from '../chapterScroll'

export function Chapters({ children }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const sections = Array.from(root.current.querySelectorAll(':scope > section'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stopWatching
    let bounds = []
    let scrollBounds = []
    let headings = []
    let frame

    // The section anchors stay in normal flow. Move only the outgoing surface
    // and ease both ends of the motion over the full distance to the next page.
    function draw() {
      frame = null
      const y = window.scrollY
      for (const heading of headings) {
        const pinned = y > heading.top + 8
        if (pinned !== heading.pinned) {
          heading.element.classList.toggle('is-pinned', pinned)
          heading.pinned = pinned
        }
        // Release the sticky title as soon as the section starts to recede.
        // Its upward travel must outpace the sheet's downward parallax.
        const exit = Math.min(window.innerHeight, Math.max(0, y - heading.release))
        if (heading.exit !== exit) {
          heading.sticky.forEach(element => element.style.setProperty('--title-exit', `${-exit}px`))
          heading.exit = exit
        }
      }
      for (const item of bounds) {
        const progress = Math.min(1, Math.max(0, (y - item.start) / (item.end - item.start)))
        if (item.progress === progress) continue
        item.progress = progress
        const depth = progress * progress * (3 - 2 * progress)
        item.sheet.style.transform = progress
          ? `translateY(${depth * item.lift}px) scale(${1 - .035 * depth})`
          : ''
        item.sheet.style.opacity = progress ? 1 - depth * depth : ''
      }
    }

    function onScroll() {
      if (frame == null) frame = requestAnimationFrame(draw)
    }

    function measure() {
      const y = window.scrollY
      const height = window.innerHeight
      const headerHeight = parseFloat(getComputedStyle(sections[0]).scrollMarginTop)
      const rects = sections.map(section => section.getBoundingClientRect())
      const release = rects.map(rect => Math.max(rect.top - headerHeight, rect.bottom - height) + y)
      headings = sections.map((section, index) => ({
        element: section.querySelector('.section-title'),
        sticky: section.querySelectorAll('.page-container > .section-title, .career-heading, .career-profile'),
        top: rects[index].top + y,
        release: release[index],
      })).filter(({ element }) => element)
      bounds = sections.slice(0, -1).map((section, index) => ({
        sheet: section.firstElementChild,
        start: release[index],
        end: rects[index + 1].top + y - headerHeight,
        lift: Math.min(100, height * .12),
      }))
      // Stop before the footer too, without fading the final chapter.
      const bottom = release.at(-1)
      scrollBounds = [...bounds, { start: bottom, end: bottom }]
      if (frame == null) draw()
    }

    const observer = new ResizeObserver(measure)
    function disconnect() {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      stopWatching?.()
      stopWatching = null
      cancelAnimationFrame(frame)
      frame = null
      headings.forEach(({ element, sticky }) => {
        element.classList.remove('is-pinned')
        sticky.forEach(item => item.style.removeProperty('--title-exit'))
      })
      bounds.forEach(({ sheet }) => {
        sheet.style.transform = ''
        sheet.style.opacity = ''
      })
    }
    function configure() {
      disconnect()
      if (reduced.matches) return
      sections.forEach(section => observer.observe(section))
      window.addEventListener('resize', measure)
      window.addEventListener('scroll', onScroll, { passive: true })
      measure()
      stopWatching = watchChapterScroll(() => scrollBounds)
    }
    configure()
    reduced.addEventListener('change', configure)
    return () => {
      disconnect()
      reduced.removeEventListener('change', configure)
    }
  }, [])

  return (
    <main id="main-content" className="chapters" tabIndex={-1} ref={root}>
      {children}
    </main>
  )
}

export default function Chapter({ className, children, ...props }) {
  return (
    <section className="chapter scroll-mt-16 lg:scroll-mt-0" {...props}>
      <div className={`chapter-sheet ${className}`}>{children}</div>
    </section>
  )
}
