import { createScrollMotion } from './scrollMotion.js'

const motion = createScrollMotion(top => window.scrollTo({ top, behavior: 'instant' }))
let transition

export function isNavigating() {
  return motion.active || Boolean(transition)
}

function cancelNavigation() {
  motion.cancel()
  transition?.cancel()
  transition = null
}

export function watchNavigation() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'resize', 'pagehide', 'popstate', 'hashchange']
  const cancel = event => {
    // A second anchor click retargets the same spring with its current speed.
    if (event.type === 'pointerdown' && event.target.closest?.('a[href^="#"]')) return
    cancelNavigation()
  }
  events.forEach(type => window.addEventListener(type, cancel, { passive: true, capture: true }))
  reduced.addEventListener('change', cancelNavigation)
  return () => {
    cancelNavigation()
    events.forEach(type => window.removeEventListener(type, cancel, true))
    reduced.removeEventListener('change', cancelNavigation)
  }
}

// Land before the incoming document is painted. Leave history restoration to
// the browser, and never pull a reader back after they have started scrolling.
export function alignInitialAnchor(section) {
  if (!section || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return
  const align = () => section.scrollIntoView({ block: 'start', behavior: 'instant' })
  align()
  const landing = window.scrollY
  let disposed = false
  document.fonts.ready.then(() => {
    if (!disposed && window.location.hash === '#' + section.id && Math.abs(window.scrollY - landing) < 1) align()
  })
  return () => { disposed = true }
}

// Keep the menu and table of contents live during long jumps. Animating the
// content directly avoids a full-document snapshot swallowing a second click.
function switchSection(section, delta, move) {
  const content = section.closest('.detail-sections') || section.closest('main')
  const surface = section.classList.contains('chapter') ? section.firstElementChild : content
  const travel = Math.sign(delta) * 14
  const exit = content.animate([{ opacity: 1 }, { opacity: .32 }], {
    duration: 80, easing: 'ease-in', fill: 'forwards',
  })
  transition = exit
  exit.onfinish = () => {
    if (transition !== exit) return
    exit.cancel()
    section.classList.add('section-arrival')
    move()
    const enter = surface.animate(
      [{ opacity: .32, translate: '0 ' + travel + 'px' }, { opacity: 1, translate: '0 0' }],
      { duration: 270, easing: getComputedStyle(section).getPropertyValue('--ease-out').trim() },
    )
    transition = enter
    const clear = () => {
      section.classList.remove('section-arrival')
      if (transition === enter) transition = null
    }
    enter.finished.then(clear, clear)
  }
}

// Leave cross-document navigation, modified clicks and external links native.
export function navigateSection(event) {
  const link = event.currentTarget
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
    link.pathname !== window.location.pathname || !link.hash) return
  const section = document.getElementById(link.hash.slice(1))
  if (!section) return

  event.preventDefault()
  const detail = section.classList.contains('detail-section')
  const keyboard = event.detail === 0
  if (transition) cancelNavigation()
  const offset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
  const from = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  const to = Math.max(0, Math.min(max, from + section.getBoundingClientRect().top - offset))
  const delta = to - from
  const updateHash = () => {
    if (window.location.hash !== link.hash) {
      if (detail) window.history.pushState(null, '', link.hash)
      else window.history.replaceState(window.history.state, '', link.hash)
    }
  }

  if (keyboard || matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(delta) < 2) {
    motion.cancel()
    updateHash()
    window.scrollTo({ top: to, behavior: 'instant' })
    if (keyboard) {
      section.setAttribute('tabindex', '-1')
      section.focus({ preventScroll: true })
    }
  } else if (Math.abs(delta) <= window.innerHeight * 1.35) {
    updateHash()
    motion.start(from, to)
  } else {
    motion.cancel()
    switchSection(section, delta, () => {
      updateHash()
      window.scrollTo({ top: to, behavior: 'instant' })
    })
  }
}
