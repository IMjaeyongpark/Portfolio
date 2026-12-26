import { createScrollMotion } from './scrollMotion.js'

const EPSILON = 1
const GESTURE_GAP = 110

// Mouse wheels turn one page at its boundary. Inside a long section the
// browser owns the scroll, including touch, keyboard and scrollbar input.
export function watchChapterScroll(getBounds) {
  const motion = createScrollMotion(top => window.scrollTo({ top, behavior: 'instant' }))
  let lastWheel = -Infinity
  let previous = 0
  let target = 0
  let intent = 0
  let coasting = false
  let pressure = 0

  function interrupt() {
    motion.cancel()
    previous = 0
    intent = 0
    coasting = false
    pressure = 0
  }

  function moveTo(top, speed) {
    target = top
    intent = 0
    coasting = true
    pressure = 0
    motion.start(window.scrollY, target, speed)
  }

  function onWheel(event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
    if (event.target.closest?.('.main-navigation') && window.matchMedia('(width < 48rem)').matches) return
    if (!event.cancelable) return interrupt()

    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
    const delta = event.deltaY * unit
    const sign = Math.sign(delta)
    const amount = Math.abs(delta)
    const now = performance.now()
    const elapsed = now - lastWheel
    const reversed = sign !== Math.sign(previous)
    // A new swipe can begin before the tail of the old one has ended.
    // A slow continuous trackpad push should not get stuck waiting for a
    // pause. Count sustained movement only after landing, never a fading tail.
    pressure = coasting && !motion.active && amount >= 3 && amount >= Math.abs(previous)
      ? pressure + Math.min(amount, 8) : 0
    const renewed = pressure >= 24 || (amount >= 10 && amount > Math.abs(previous) * 1.6)
    const notch = amount >= 40 && delta === previous && elapsed > 30
    const fresh = reversed || elapsed > GESTURE_GAP || renewed || notch
    previous = delta
    lastWheel = now
    if (fresh) intent = 0

    if (motion.active && !reversed) {
      if (!fresh || Math.abs(target - window.scrollY) > 6) {
        event.preventDefault()
        return
      }
      motion.cancel()
      window.scrollTo({ top: target, behavior: 'instant' })
    }
    if (coasting && !fresh) {
      event.preventDefault()
      return
    }
    coasting = false

    const y = window.scrollY
    const forward = delta > 0
    const gaps = getBounds()
    const gap = forward
      ? gaps.find(item => item.end > y + EPSILON)
      : gaps.findLast(item => item.start < y - EPSILON)
    if (!gap) return interrupt()

    const edge = forward ? gap.start : gap.end
    const distance = (edge - y) * sign
    if (distance > amount + EPSILON) return interrupt()
    event.preventDefault()
    if (distance > EPSILON) {
      // Preserve the last lines of a long chapter without a timed input lock.
      moveTo(edge, delta * 1000 / Math.max(16, Math.min(60, elapsed)))
      return
    }

    // Reverse a turn from the current frame, even on a small opposing swipe.
    intent += amount
    if (intent >= 8 || distance < -EPSILON || motion.active) {
      moveTo(forward ? gap.end : gap.start)
    }
  }

  const interrupts = ['touchstart', 'pointerdown', 'keydown', 'resize', 'hashchange', 'pagehide']
  interrupts.forEach(type => window.addEventListener(type, interrupt, { passive: true }))
  window.addEventListener('wheel', onWheel, { passive: false })
  return () => {
    interrupt()
    interrupts.forEach(type => window.removeEventListener(type, interrupt))
    window.removeEventListener('wheel', onWheel)
  }
}
