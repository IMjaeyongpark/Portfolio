import { casing, ceramic, silver, sapphire, iris, led, pulse } from './palette.js'

// Eight VMs across the three projects. The tray, disk and control layer
// are separate so each provisioning step can bring its own layer into focus.
export function buildHost({ box }, model) {
  switch (model) {
    case 'host':
      box(0, -9, 0, 237, 17, 165, 8, silver)
      box(0, 0, 0, 258, 32, 182, 14, ceramic, 'tray')
      box(0, 0, 89, 218, 12, 5, 2.5, casing, 'matte')
      box(-54, 0, 92, 80, 3, 2, 1, led, 'light')
      for (const x of [68, 80, 92]) box(x, 0, 92, 5, 5, 2, 1, pulse, 'light')
      break
    case 'board':
      box(0, -5, 0, 223, 13, 157, 6, casing, 'glass')
      box(0, 1, 0, 222, 3, 156, 1.5, led, 'light')
      box(0, 6, 0, 224, 11, 158, 5, silver, 'tray')
      for (const side of [-1, 1]) {
        for (let i = -2; i <= 2; i++) {
          box(side * 94, 11.5, i * 14, 16, 1.5, 5, .75, casing, 'matte')
        }
      }
      break
    case 'socket':
      box(0, -2, 0, 157, 11, 144, 5, sapphire, 'glass')
      box(0, 3, 0, 154, 5, 141, 2.5, ceramic, 'tray')
      break
    case 'vm':
    case 'vm-accent':
      box(0, 0, 0, 55, 55, 55, 10, model === 'vm' ? sapphire : iris, 'glass')
      box(-6, -12, 27.5, 19, 3, 2, 1, pulse, 'light')
      box(11, -12, 27.5, 4, 3, 2, 1, led, 'light')
      break
  }
}

export function drawHost(draw, time, selection) {
  const yaw = -.61 + .135 * Math.sin(time * .62)
  const pitch = .435 + .025 * Math.sin(time * .84)
  const weight = index => Math.max(0, 1 - Math.abs(selection - index))
  const cycle = time * 1.1 + 1.35
  const open = .5 - .5 * Math.cos(cycle)
  const float = 2 * Math.sin(time * 1.3)
  const c = Math.cos(yaw), s = Math.sin(yaw)
  const a = Math.cos(pitch), b = Math.sin(pitch)
  function place(name, x, y, z, light) {
    const depth = z * c - x * s
    draw(name, x * c + z * s, float + y * a - depth * b, y * b + depth * a,
      1, yaw, pitch, 0, light)
  }

  place('host', 0, -78, 0, weight(0))
  place('board', 0, -45 + 3 * open, 0, weight(1))
  place('socket', 0, -24 + 5 * open, 0, weight(3))
  for (let i = 0; i < 8; i++) {
    const layer = i >> 2
    const lift = .5 - .5 * Math.cos(cycle - (i % 4) * .28)
    const radius = 32 + lift * (6 + 3 * weight(2))
    const y = 14 + layer * 62 + open * 6 + lift * (4 + layer * 10)
    const light = .5 + .5 * Math.cos(time * 1.65 - i * .8)
    place(i === 5 ? 'vm-accent' : 'vm', i % 2 ? radius : -radius, y,
      i & 2 ? radius : -radius, weight(2) * light ** 4)
  }
}
