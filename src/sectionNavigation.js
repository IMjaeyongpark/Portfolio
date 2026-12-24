// Leave cross-document links, modified clicks and browser history navigation native.
export function navigateSection(event) {
  if (window.location.pathname !== '/' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const hash = event.currentTarget.hash
  const section = document.getElementById(hash.slice(1))
  if (!section) return

  event.preventDefault()
  const keyboard = event.detail === 0
  const move = () => {
    window.history.replaceState(null, '', hash)
    section.scrollIntoView({ behavior: 'instant', block: 'start' })
    if (keyboard) {
      section.setAttribute('tabindex', '-1')
      section.focus({ preventScroll: true })
    }
  }

  const offset = parseFloat(getComputedStyle(section).scrollMarginTop)
  if (keyboard || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Math.abs(section.getBoundingClientRect().top - offset) < 2) {
    move()
    return
  }

  // Paint the destination before taking its snapshot, even if its reveal
  // observer has not yet had a chance to see the new scroll position.
  const enter = () => {
    section.classList.add('section-arrival')
    move()
  }
  let transition
  if (document.startViewTransition) {
    transition = document.startViewTransition(enter)
  } else {
    enter()
    transition = section.animate(
      [{ opacity: .4, translate: '0 6px' }, { opacity: 1, translate: '0 0' }],
      { duration: 270, easing: getComputedStyle(section).getPropertyValue('--ease-out').trim() },
    )
  }

  const clear = () => section.classList.remove('section-arrival')
  transition.finished.then(clear, clear)
}
