import { casing, ink, led, pulse, signal } from './palette.js'

// One virtual endpoint routes to either physical host. Hardware stays in
// place when the active server changes; only the link and indicators change.
const spacing = 143
const centerY = -40
const pitch = .25
const silver = 0xdadfe0
const slate = 0x797c82

function server(box, active) {
  const skin = active ? casing : 0xa4a7a9
  const indicator = active ? led : 0xcbd0d5
  // Brushed enclosure, recessed front panel and rack ears.
  box(0, 0, 0, 136, 176, 106, 8, silver)
  box(0, 0, 52, 123, 164, 6, 3, ink, 'matte')
  for (const side of [-1, 1]) {
    box(side * 61, 0, 53, 7, 154, 5, 2, silver)
    for (const y of [-70, -8, 70]) box(side * 61, y, 56, 3, 3, 1, .5, slate)
    box(side * 68, -1, -3, 2, 152, 81, 1, skin)
    box(side * 69, 1, 30, 1, 128, 2, .5, indicator, 'light')
    for (let i = 0; i < 11; i++) {
      box(side * 69, -59 + i * 5, -4, 1.5, 2, 46, .7, ink, 'matte')
    }
    for (let i = 0; i < 5; i++) {
      box(side * (33 + i * 5), 88, 0, 2, 1, 66, .5, slate)
    }
  }

  // Six hot-swap shelves with a lever, cooling slots and drive status.
  for (let row = 0; row < 6; row++) {
    const y = 42 - row * 22
    box(0, y, 55, 112, 19.5, 7, 2, skin)
    box(-6, y, 58, 67, 15, 3, 1.4, ink, 'matte')
    for (let i = 0; i < 11; i++) box(-36 + i * 6, y, 60, 2.5, 11, 1.6, .8, 0x515558)
    box(-48, y, 59, 8, 14, 4, 1.8, silver)
    box(41, y, 58, 21, 14, 3, 1.5, ink)
    box(41, y, 60, 13, 3, 1.5, .7, indicator, 'light')
  }

  box(0, 67, 55, 112, 23, 8, 3, skin, 'glass')
  box(-9, 67, 59, 82, 9, 2, 1, ink)
  box(-9, 67, 60, 76, 2, 1, .5, active ? 0x2f66c4 : slate, 'light')
  box(43, 67, 59, 10, 10, 4, 2, silver)
  box(43, 67, 61, 5, 5, 2, 1, indicator, 'light')
}

function networkSwitch(box) {
  box(0, 0, 0, 108, 36, 69, 8, silver)
  box(0, 0, 0, 109, 18, 70, 5, 0x161d21, 'glass')
  for (let i = -3; i <= 3; i++) {
    box(i * 13, 0, 35, 10, 10, 2, 1, ink)
    box(i * 13, 3, 36, 6, 2, 1, .5, led, 'light')
  }
  box(0, 18, 0, 38, 2, 26, 1, casing)
  for (const x of [-8, 0, 8]) box(x, 19, 0, 4, 1, 14, .5, led, 'light')
}

// A quarter ellipse joins the switch to the top of the rack. Sampling the
// same curve for the cable and the packet keeps them aligned at any angle.
function route(angle) {
  return [49 + (spacing - 49) * Math.sin(angle), 46 + 73 * Math.cos(angle), 0]
}

function cable({ vertex, triangle }, active) {
  const sides = 12
  let previous
  for (let i = 0; i <= 32; i++) {
    const angle = Math.PI * i / 64
    const center = route(angle)
    const tangent = Math.atan2(-73 * Math.sin(angle), (spacing - 49) * Math.cos(angle))
    const ring = []
    for (let j = 0; j < sides; j++) {
      const theta = 2 * Math.PI * j / sides
      const normal = [-Math.sin(tangent) * Math.cos(theta), Math.cos(tangent) * Math.cos(theta), Math.sin(theta)]
      const point = center.map((p, axis) => p + normal[axis] * 4)
      ring.push(vertex(point, normal, active ? casing : 0x93979c, 'glass'))
    }
    if (previous) {
      for (let j = 0; j < sides; j++) {
        const k = (j + 1) % sides
        triangle(previous[j], previous[k], ring[k])
        triangle(previous[j], ring[k], ring[j])
      }
    }
    previous = ring
  }
}

export function buildFailover(mesh, model) {
  const { box } = mesh
  switch (model) {
    case 'failover-switch': return networkSwitch(box)
    case 'failover-live': return server(box, true)
    case 'failover-idle': return server(box, false)
    case 'failover-link': return cable(mesh, true)
    case 'failover-spare': return cable(mesh, false)
    case 'failover-activity': return box(0, 0, 0, 14, 3, 1, .5, pulse, 'light')
    case 'failover-signal': return box(0, 0, 0, 14, 14, 14, 7, signal, 'light')
  }
}

export function drawFailover(draw, time, selection) {
  draw('failover-switch', 0, 119, 0, 1, 0, .45)
  for (const side of [-1, 1]) {
    const yaw = -side * .51
    const power = side < 0 ? 1 - selection : selection
    const active = power > .5
    draw(active ? 'failover-live' : 'failover-idle', spacing * side, centerY, 0, 1, yaw, pitch, 0, power * .16)
    draw(active ? 'failover-link' : 'failover-spare', 0, 0, 0, 1, side < 0 ? Math.PI : 0)
    if (!active) continue

    // The scan light follows the front bezel in local rack coordinates.
    const x = -9 + 30 * Math.sin(time * 3)
    const z = 61 * Math.cos(yaw) - x * Math.sin(yaw)
    draw('failover-activity', spacing * side + x * Math.cos(yaw) + 61 * Math.sin(yaw),
      centerY + 67 * Math.cos(pitch) - z * Math.sin(pitch),
      67 * Math.sin(pitch) + z * Math.cos(pitch), 1, yaw, pitch)

    const t = (time * .75 + .48) % 1
    const [px, py] = route(t * Math.PI * .5)
    const scale = Math.min(1, t * 8, (1 - t) * 8) * power
    draw('failover-signal', side * px, py, 0, scale)
  }
}
