// Exact critically damped spring. Time is in seconds, velocity in px/s.
// Sample from the last visible position when the destination changes.
export function createScrollMotion(write) {
  let frame = null
  let velocity = 0

  function cancel() {
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
    velocity = 0
  }

  function start(from, to, initialVelocity = velocity) {
    cancel()
    const offset = from - to
    const distance = Math.abs(offset)
    const finish = () => {
      frame = null
      velocity = 0
      write(to)
    }
    if (distance < 1) return finish()

    // Small corrections settle faster than a page turn. Limit incoming
    // speed toward the target to prevent overshoot, retaining reverse inertia.
    const response = .19 + .19 * Math.min(1, distance / 720)
    const omega = 2 * Math.PI / response
    const speed = Math.min(omega * distance, Math.abs(initialVelocity))
    const impulse = Math.sign(initialVelocity) * speed + omega * offset
    const started = performance.now()

    function tick(now) {
      const elapsed = Math.max(0, now - started) / 1000
      const decay = Math.exp(-omega * elapsed)
      const remaining = (offset + impulse * elapsed) * decay
      if (Math.abs(remaining) < .75) return finish()

      velocity = impulse * decay - omega * remaining
      write(to + remaining)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }

  return { start, cancel, get active() { return frame !== null } }
}
