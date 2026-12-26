import { casing, ceramic, silver, sapphire, iris, led, pulse } from './palette.js'

// One virtual endpoint, two physical machines. The cable and front panels
// identify the selected path even while the animation is paused.
const spacing = 143
const centerY = -40
const pitch = .25

function server(box, active) {
  const panel = active ? sapphire : silver
  const light = active ? pulse : ceramic

  box(0, 0, 0, 124, 163, 94, 10, casing, 'matte')
  box(0, -82, 0, 128, 13, 98, 6, silver)
  for (let row = 0; row < 4; row++) {
    const y = 60 - row * 41
    box(0, y, 0, 138, 38, 108, 10, ceramic)
    box(0, y, 52, 122, 28, 9, 4.5, panel, 'glass')
    for (const x of [-44, -33, -22]) box(x, y, 57, 4, 10, 2, 1, casing, 'matte')
    box(35, y, 57, 26, 4, 2, 1, light, 'light')
    if (row === 0) box(-9, y, 57, 6, 6, 2, 1, active ? led : silver, 'light')
  }
  // The inlet meets the end of the cable just above the top shelf.
  box(0, 82, 0, 26, 10, 26, 5, panel, 'glass')
}

function networkSwitch(box) {
  box(0, 0, 0, 109, 39, 69, 12, ceramic)
  box(0, 0, 33, 92, 21, 7, 3.5, casing, 'glass')
  for (let i = -2; i <= 2; i++) {
    box(i * 15, 0, 37, 8, 5, 2, 1, i === 0 ? pulse : led, 'light')
  }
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
      const point = center.map((p, axis) => p + normal[axis] * 5)
      ring.push(vertex(point, normal, active ? sapphire : silver, 'glass'))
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
    case 'failover-signal': return box(0, 0, 0, 20, 20, 20, 10, iris, 'glass')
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

    const t = (time * .75 + .48) % 1
    const [px, py] = route(t * Math.PI * .5)
    const scale = Math.min(1, t * 8, (1 - t) * 8) * power
    draw('failover-signal', side * px, py, 0, scale)
  }
}
