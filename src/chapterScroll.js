import { createScrollMotion } from './scrollMotion'

const EPSILON = 1
const READ_PAUSE = 360
const LANDING_PAUSE = 220

// Only take over vertical wheel input at the edges of a chapter.
export function watchChapterScroll(getBounds) {
  const motion = createScrollMotion(top => window.scrollTo({ top, behavior: 'instant' }))
  const nativeEnd = 'onscrollend' in document
  let lastStop = window.scrollY
  let lastWheel = -Infinity
  let direction = 0
  let holdUntil = 0
  let intent = 0
  let timer

  function interrupt() {
    clearTimeout(timer)
    motion.cancel()
    lastStop = window.scrollY
    direction = 0
    holdUntil = 0
    intent = 0
  }

  function moveTo(target, duration, pause) {
    direction = Math.sign(target - window.scrollY)
    intent = 0
    motion.start(window.scrollY, target, duration, () => {
      lastStop = window.scrollY
      holdUntil = performance.now() + pause
    })
  }

  function turn({ start, end }, forward) {
    const target = forward ? end : start
    const remaining = Math.abs(target - window.scrollY) / (end - start)
    moveTo(target, 160 + 260 * remaining, LANDING_PAUSE)
  }

  function onWheel(event) {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.target.closest?.('.main-navigation') && window.matchMedia('(width < 48rem)').matches) return
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
    if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
    const delta = event.deltaY * unit
    const sign = Math.sign(delta)
    const now = performance.now()
    if (sign !== direction) interrupt()
    if (now - lastWheel > 100) intent = 0
    lastWheel = now
    direction = sign

    // Momentum must not restart a turn or carry the last lines off screen.
    // A deliberate reversal always takes effect immediately.
    if (motion.active || now < holdUntil) {
      event.preventDefault()
      return
    }

    const y = window.scrollY
    const forward = delta > 0
    const gaps = getBounds()
    const gap = forward
      ? gaps.find(item => item.end > y + EPSILON)
      : gaps.findLast(item => item.start < y - EPSILON)
    if (!gap) return

    const edge = forward ? gap.start : gap.end
    const distance = (edge - y) * sign
    if (distance > Math.abs(delta) + EPSILON) return
    event.preventDefault()
    if (distance > EPSILON) {
      // The gesture started inside a long chapter. Finish reading it first.
      moveTo(edge, Math.min(280, 110 + distance * .6), READ_PAUSE)
      return
    }

    // Ignore tiny trackpad noise without exposing a sliver of the next page.
    intent += Math.abs(delta)
    if (intent >= 12 || distance < -EPSILON) turn(gap, forward)
  }

  // Touch, scrollbars and non-cancelable wheel events keep native movement.
  // Resolve a partial turn on release, without another delay after scrollend.
  function settle() {
    if (motion.active) return
    const y = window.scrollY
    const from = lastStop
    lastStop = y
    if (document.documentElement.dataset.input === 'keyboard') return
    const gaps = getBounds()
    const gap = gaps.find(({ start, end }) => y > start + EPSILON && y < end - EPSILON)
    if (!gap) {
      // A native scroll can also land exactly on a chapter edge.
      const landed = gaps.some(({ start, end }) => direction > 0
        ? from < start - EPSILON && Math.abs(y - start) <= EPSILON
        : from > end + EPSILON && Math.abs(y - end) <= EPSILON)
      if (landed && performance.now() - lastWheel < 200) holdUntil = performance.now() + READ_PAUSE
      return
    }

    const { start, end } = gap
    const midpoint = (start + end) / 2
    const threshold = Math.min(40, (end - start) * .05)
    const forward = from < start - EPSILON || from > end + EPSILON || Math.abs(y - from) < 2
      ? y > midpoint
      : y > from ? y - start > threshold : end - y <= threshold
    turn(gap, forward)
  }

  function scheduleSettle() {
    clearTimeout(timer)
    if (!motion.active) timer = setTimeout(settle, 75)
  }

  const interrupts = ['touchstart', 'pointerdown', 'keydown', 'resize', 'hashchange']
  interrupts.forEach(type => window.addEventListener(type, interrupt, { passive: true }))
  window.addEventListener('wheel', onWheel, { passive: false })
  if (nativeEnd) document.addEventListener('scrollend', settle)
  else window.addEventListener('scroll', scheduleSettle, { passive: true })
  return () => {
    interrupt()
    interrupts.forEach(type => window.removeEventListener(type, interrupt))
    window.removeEventListener('wheel', onWheel)
    document.removeEventListener('scrollend', settle)
    window.removeEventListener('scroll', scheduleSettle)
  }
}
