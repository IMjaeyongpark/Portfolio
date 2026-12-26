import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createScrollMotion } from '../src/scrollMotion.js'
import { watchChapterScroll } from '../src/chapterScroll.js'

// Step the animation clock without relying on the host display or real timers.
function clock(t) {
  let now = 0
  const frames = new Set()
  t.mock.method(performance, 'now', () => now)
  globalThis.requestAnimationFrame = fn => { frames.add(fn); return fn }
  globalThis.cancelAnimationFrame = fn => frames.delete(fn)
  t.after(() => {
    delete globalThis.requestAnimationFrame
    delete globalThis.cancelAnimationFrame
  })
  return milliseconds => {
    now += milliseconds
    for (const fn of [...frames]) {
      frames.delete(fn)
      fn(now)
    }
  }
}

test('the spring settles on the same target across frame rates without bouncing', t => {
  const step = clock(t)
  const positions = [60, 120].map(hz => {
    const visits = []
    const motion = createScrollMotion(y => visits.push(y))
    motion.start(0, 720)
    for (let i = 0; i < hz; i++) step(1000 / hz)
    assert.equal(motion.active, false)
    assert.equal(visits.at(-1), 720)
    assert.ok(visits.every((y, i) => y >= (visits[i - 1] ?? 0) && y <= 720))
    return visits[hz / 10 - 1]
  })
  assert.ok(Math.abs(positions[0] - positions[1]) < .001)
})

test('retargeting brakes the moving surface before reversing, and cancellation stops writes', t => {
  const step = clock(t)
  let y = 0
  const motion = createScrollMotion(top => { y = top })
  motion.start(0, 800)
  step(100)
  const turn = y
  motion.start(y, 0)
  step(8)
  assert.ok(y > turn && y < turn + 40)
  step(100)
  assert.ok(y < turn)
  motion.cancel()
  const stopped = y
  step(800)
  assert.equal(y, stopped)
})

function chapters(t) {
  const page = new EventTarget()
  page.scrollY = 0
  page.scrollTo = ({ top }) => { page.scrollY = Math.round(top) }
  globalThis.window = page
  const stop = watchChapterScroll(() => [{ start: 0, end: 720 }, { start: 1200, end: 1920 }])
  t.after(() => {
    stop()
    delete globalThis.window
  })
  function wheel(deltaY, cancelable = true) {
    const event = new Event('wheel', { cancelable })
    Object.assign(event, { deltaY, deltaX: 0, deltaMode: 0 })
    page.dispatchEvent(event)
    return event.defaultPrevented
  }
  return { step: clock(t), page, wheel }
}

test('one swipe settles at a reading boundary and a fresh swipe can leave immediately', t => {
  const { step, page, wheel } = chapters(t)
  page.scrollY = 850
  assert.equal(wheel(60), false)
  page.scrollY = 1150
  assert.equal(wheel(90), true)
  for (let delta = 35; delta > 0; delta--) {
    step(16)
    assert.equal(wheel(delta), true)
  }
  assert.equal(page.scrollY, 1200)
  wheel(60)
  step(700)
  assert.equal(page.scrollY, 1920)
})

test('wheel reversal returns to the start and native gestures take control', t => {
  const { step, page, wheel } = chapters(t)
  wheel(80)
  step(100)
  assert.ok(page.scrollY > 0 && page.scrollY < 720)
  wheel(-12)
  step(700)
  assert.equal(page.scrollY, 0)
  for (const event of ['touchstart', 'keydown', 'pointerdown', 'resize', 'wheel']) {
    page.scrollY = 0
    wheel(80)
    step(80)
    const y = page.scrollY
    if (event === 'wheel') assert.equal(wheel(10, false), false)
    else page.dispatchEvent(new Event(event))
    step(800)
    assert.equal(page.scrollY, y)
  }
})

test('a sustained gentle push resumes native scrolling after a turn', t => {
  const { step, page, wheel } = chapters(t)
  wheel(60)
  for (let delta = 45; delta >= 4; delta--) {
    step(16)
    wheel(delta)
  }
  assert.equal(page.scrollY, 720)
  for (let i = 0; i < 6; i++) {
    step(16)
    if (!wheel(4)) return
  }
  assert.fail('a steady trackpad gesture was swallowed')
})
