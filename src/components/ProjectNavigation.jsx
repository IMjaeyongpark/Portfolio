import { useLayoutEffect, useRef, useState } from 'react'

export default function ProjectNavigation({ sections }) {
  const navRef = useRef(null)
  const [activeId, setActiveId] = useState(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    const article = nav.closest('article')
    const targets = sections.map(({ id }) => document.getElementById(id))
    let inset = 0
    let frame

    function update() {
      frame = null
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
    let disposed = false
    if (linked) {
      linked.scrollIntoView({ behavior: 'instant' })
      // Korean font subsets can change the line count above a deep link.
      // Only correct the initial landing while the reader is still there.
      const landing = window.scrollY
      document.fonts.ready.then(() => {
        if (disposed || Math.abs(window.scrollY - landing) > 1 || window.location.hash !== `#${linked.id}`) return
        measure()
        linked.scrollIntoView({ behavior: 'instant' })
      })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    observer.observe(article)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)
    window.addEventListener('resize', measure)
    return () => {
      disposed = true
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
          <a key={id} href={`#${id}`} className="focus-ring text-link" aria-current={activeId === id ? 'location' : undefined}>
            {title}
          </a>
        ))}
      </div>
    </nav>
  )
}
