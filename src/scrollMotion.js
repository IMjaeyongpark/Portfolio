// A new destination starts from the current position. Carry the velocity
// forward only when it still points at the destination, without overshoot.
export function createScrollMotion(write) {
  let frame = null
  let velocity = 0

  function cancel() {
    cancelAnimationFrame(frame)
    frame = null
    velocity = 0
  }

  function start(from, to, duration, onFinish) {
    const delta = to - from
    const slope = Math.max(0, Math.min(3, velocity * duration / delta))
    cancel()
    if (!duration || Math.abs(delta) < 1) {
      write(to)
      onFinish?.()
      return
    }

    const started = performance.now()
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - started) / duration))
      const progress = t * t * (3 - 2 * t) + slope * t * (1 - t) ** 2
      velocity = delta / duration * (1 - t) * (6 * t + slope * (1 - 3 * t))
      write(from + delta * progress)
      if (t < 1) frame = requestAnimationFrame(tick)
      else {
        frame = null
        onFinish?.()
      }
    }
    frame = requestAnimationFrame(tick)
  }

  return { start, cancel, get active() { return frame !== null } }
}
