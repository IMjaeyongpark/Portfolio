import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { navigation, portfolio } from '../data/portfolio'
import Icon from './Icon'
import { navigateSection } from '../sectionNavigation'

export default function Header() {
  const isHomePage = window.location.pathname === '/'
  const initialHash = window.location.hash
  const initialActiveHref = navigation.some((item) => item.href === initialHash) ? initialHash : '#top'
  const [activeHref, setActiveHref] = useState(isHomePage ? initialActiveHref : null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const headerRef = useRef(null)

  useLayoutEffect(() => {
    if (!isHomePage || !window.location.hash) return undefined

    const hash = window.location.hash
    const target = document.querySelector(hash)
    if (!target) return undefined

    let scrollFrame
    const renderFrame = window.requestAnimationFrame(() => {
      scrollFrame = window.requestAnimationFrame(() => {
        if (hash === '#top') {
          window.scrollTo({ top: 0, behavior: 'instant' })
        } else {
          target.scrollIntoView({ behavior: 'instant', block: 'start' })
        }
        setActiveHref(navigation.some((item) => item.href === hash) ? hash : '#projects')
      })
    })

    return () => {
      window.cancelAnimationFrame(renderFrame)
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame)
    }
  }, [isHomePage])

  const handleNavigation = (event) => {
    setMenuOpen(false)
    navigateSection(event)
  }

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const closeOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!isHomePage) return undefined

    let marker = 0
    const updateActiveSection = () => {
      const lastItem = navigation.at(-1)
      const lastSection = document.querySelector(lastItem.href)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const activeItem = atBottom && lastSection?.getBoundingClientRect().top < window.innerHeight
        ? lastItem
        : [...navigation].reverse().find((item) => {
        const section = document.querySelector(item.href)
        return section && section.getBoundingClientRect().top <= marker
      })

      setActiveHref(activeItem?.href ?? '#top')
    }

    let observer
    const observeSections = () => {
      observer?.disconnect()
      const offset = parseFloat(getComputedStyle(document.getElementById('top')).scrollMarginTop)
      marker = offset + Math.round((window.innerHeight - offset) * .32)
      observer = new IntersectionObserver(updateActiveSection, {
        rootMargin: `-${offset}px 0px -${window.innerHeight - marker}px 0px`,
      })
      document.querySelectorAll('main > section').forEach((section) => observer.observe(section))
      updateActiveSection()
    }
    observeSections()
    window.addEventListener('resize', observeSections)
    window.addEventListener('scrollend', updateActiveSection)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
      window.removeEventListener('scrollend', updateActiveSection)
    }
  }, [isHomePage])

  return (
    <header ref={headerRef} className="site-header fixed z-40">
      <div className="flex h-16 items-center justify-between gap-3 px-5 sm:px-8 lg:h-auto lg:px-0">
        <a href={isHomePage ? '#top' : '/#top'} onClick={handleNavigation} className="focus-ring flex min-h-11 items-center text-[15px] font-extrabold tracking-[0.025em] text-ink sm:text-[17px] lg:hidden">
          <span className="brand-mark" aria-hidden="true" />
          {portfolio.brand}
        </a>
        <button ref={menuButton} type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setMenuOpen(!menuOpen)} className="focus-ring pressable order-last -mr-2 flex size-11 items-center justify-center rounded-xl text-ink md:hidden">
          <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
        </button>
        <nav id="main-navigation" aria-label="주요 메뉴" className={`main-navigation ${menuOpen ? 'flex' : 'hidden'} md:flex`}>
          {navigation.map((item) => {
            const isActive = activeHref === item.href || (!isHomePage && (item.paths ?? [`/${item.href.slice(1)}/`]).some((path) => window.location.pathname.startsWith(path)))

            return (
              <a
                key={item.href}
                href={isHomePage ? item.href : `/${item.href}`}
                onClick={handleNavigation}
                aria-current={isActive ? 'page' : undefined}
                className="focus-ring menu-item"
              >
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>
        {portfolio.github && (
          <a href={portfolio.github} target="_blank" rel="noreferrer" className="text-link focus-ring pressable ml-auto font-semibold text-ink md:ml-0 lg:hidden">
            GitHub <Icon name="diagonal" size={17} /><span className="sr-only"> (새 탭에서 열기)</span>
          </a>
        )}
      </div>
    </header>
  )
}
