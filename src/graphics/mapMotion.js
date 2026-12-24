import { createScene } from './infrastructure'

// Local simulation time keeps the scene still when scrolling away, hiding
// the tab or pausing. Selection and resize still produce a single frame.
export function mountMap(canvas, onReady) {
  let scene = createScene(canvas)
  if (!scene) return null
  let layout, previous, frame
  let playing = false
  let visible = false
  let ready = false
  let time = 0
  let target = 0, selection = 0
  let yaw = 0, pitch = 0, turn = 0, tilt = 0
  let entrance
  const easing = getComputedStyle(canvas).getPropertyValue('--ease-out').trim()
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')

  function draw(now) {
    frame = null
    if (!visible || !scene || !layout || document.hidden) return
    const seconds = Math.min(.06, (now - (previous ?? now)) / 1000)
    previous = now
    const step = playing ? 1 - Math.exp(-seconds * 9) : 1
    if (playing) {
      time += seconds
      yaw += (turn - yaw) * step
      pitch += (tilt - pitch) * step
    }
    selection += (target - selection) * step
    scene.draw(layout, time, selection, yaw, pitch)
    if (!ready) {
      ready = true
      onReady(true)
    }
    if (playing) invalidate()
    else previous = null
  }

  function invalidate() {
    if (frame == null && visible && scene && !document.hidden) frame = requestAnimationFrame(draw)
  }

  const resize = new ResizeObserver(([entry]) => {
    const w = entry.contentRect.width
    if (!w) return
    const density = Math.min(2, Math.max(1.5, window.devicePixelRatio))
    canvas.width = Math.round(w * density)
    canvas.height = Math.round(canvas.width * .6)
    invalidate()
  })
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    previous = null
    invalidate()
  })
  visibility.observe(canvas)
  resize.observe(canvas)
  const events = new AbortController()
  const { signal } = events
  document.addEventListener('visibilitychange', () => {
    previous = null
    invalidate()
  }, { signal })
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    scene = null
    ready = false
    onReady(false)
  }, { signal })
  canvas.addEventListener('webglcontextrestored', () => {
    scene = createScene(canvas)
    invalidate()
  }, { signal })
  return {
    display(next, index, play) {
      const keyboard = document.documentElement.dataset.input === 'keyboard'
      if (!play || next !== layout) entrance?.cancel()
      if (next !== layout) {
        if (ready && play && !keyboard) {
          entrance = canvas.animate([
            { opacity: .35, transform: 'translateY(1%) scale(.99)' },
            { opacity: 1, transform: 'none' },
          ], { duration: 300, easing })
        }
        layout = next
        selection = index
        time = 0
      }
      target = index
      playing = play
      if (!playing || keyboard) selection = target
      invalidate()
    },
    point(x = 0, y = 0) {
      if (!pointer.matches) return
      turn = .28 * x
      tilt = .16 * y
    },
    dispose() {
      entrance?.cancel()
      events.abort()
      resize.disconnect()
      visibility.disconnect()
      cancelAnimationFrame(frame)
      scene?.dispose()
    },
  }
}
