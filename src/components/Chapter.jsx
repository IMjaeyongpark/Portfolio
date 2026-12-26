import { useLayoutEffect, useRef } from 'react'
import { watchChapterScroll } from '../chapterScroll'

function smoothStep(value) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

export function Chapters({ children }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const sections = Array.from(root.current.querySelectorAll(':scope > section'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stopWatching
    let bounds = []
    let scrollBounds = []
    let headings = []

    // The section anchors stay in normal flow. Move only the outgoing surface
    // and ease both ends of the motion over the full distance to the next page.
    function draw() {
      const y = window.scrollY
      for (const heading of headings) {
        // Pinning follows the scroll position in both directions. A section
        // with no internal scroll should never flash a compact title on exit.
        const pin = smoothStep((Math.min(y, heading.release) - heading.top) / 72)
        if (pin !== heading.pin) {
          heading.element.style.setProperty('--pin', pin)
          heading.pin = pin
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
        const depth = smoothStep(progress)
        item.sheet.style.transform = progress
          ? `translateY(${depth * item.lift}px) scale(${1 - .024 * depth})`
          : ''
        item.sheet.style.opacity = progress ? 1 - depth * depth : ''
      }
    }

    function measure() {
      const y = window.scrollY
      const height = window.innerHeight
      const headerHeight = parseFloat(getComputedStyle(sections[0]).scrollMarginTop)
      const rects = sections.map(section => section.getBoundingClientRect())
      const maxY = Math.max(0, document.documentElement.scrollHeight - height)
      const starts = rects.map(rect => Math.min(maxY, rect.top + y - headerHeight))
      const release = rects.map((rect, i) => {
        const end = Math.min(maxY, Math.max(starts[i], rect.bottom + y - height))
        // When only bottom padding extends below the fold, treat the chapter
        // as one screen, including when returning to it from below.
        return end - starts[i] < 48 ? starts[i] : end
      })
      headings = sections.map((section, index) => ({
        element: section.querySelector('.section-title'),
        sticky: section.querySelectorAll('.page-container > .section-title, .career-heading, .career-profile'),
        top: rects[index].top + y,
        release: release[index],
      })).filter(({ element }) => element)
      bounds = sections.slice(0, -1).map((section, index) => ({
        sheet: section.firstElementChild,
        start: release[index],
        end: starts[index + 1],
        lift: Math.min(84, height * .1),
      })).filter(item => item.end > item.start)
      // Stop before the footer too, without fading the final chapter.
      const bottom = release.at(-1)
      scrollBounds = [...bounds, { start: bottom, end: bottom }]
      draw()
    }

    const observer = new ResizeObserver(measure)
    function disconnect() {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', draw)
      stopWatching?.()
      stopWatching = null
      headings.forEach(({ element, sticky }) => {
        element.style.removeProperty('--pin')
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
      // Scroll events run before paint. Use the cached geometry in that same
      // frame so the sheet and its pinned title never trail the viewport.
      window.addEventListener('scroll', draw, { passive: true })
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
