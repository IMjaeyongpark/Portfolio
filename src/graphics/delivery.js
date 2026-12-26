import { casing, ceramic, silver, sapphire, iris, led, pulse } from './palette.js'

// A swept figure eight. The depth offset separates the two lanes at the crossing.
// Packets and geometry share this moving frame, including the banking of the track.
const turns = Math.PI * 2
const segments = 320

function frame(t) {
  const s = Math.sin(t)
  const c = Math.cos(t)
  const position = [207 * s, 82 * Math.sin(2 * t) + 14 * s, 68 * c]
  const dx = 207 * c
  const dy = 164 * Math.cos(2 * t) + 14 * c
  const dz = -68 * s
  const speed = Math.hypot(dx, dy, dz)
  const [x, y, z] = [dx / speed, dy / speed, dz / speed]
  const span = Math.hypot(x, y)
  const across = [-y / span, x / span, 0]
  const up = [-x * z / span, -y * z / span, span]
  const bank = .69 * Math.sin(2 * t - .6) + .39 * s - .12 * c
  const u = across.map((v, i) => v * Math.cos(bank) + up[i] * Math.sin(bank))
  const v = up.map((n, i) => n * Math.cos(bank) - across[i] * Math.sin(bank))
  const point = (a, b) => position.map((n, i) => n + a * u[i] + b * v[i])
  // Rz * Rx * Ry maps the object's axes to tangent, banked width and surface normal.
  const angles = [Math.atan2(-z, v[2]), Math.asin(u[2]), Math.atan2(-u[0], u[1])]
  return { point, angles, speed }
}

// Convert travel distance to curve parameter, so the image doesn't accelerate
// through the middle or slow down at the bends.
const distances = [0]
for (let i = 0; i < segments; i++) {
  distances.push(distances[i] + frame((i + .5) * turns / segments).speed)
}

function lane(progress) {
  const distance = (progress - Math.floor(progress)) * distances[segments]
  const end = distances.findIndex(n => n > distance)
  const start = end - 1
  const fraction = (distance - distances[start]) / (distances[end] - distances[start])
  return frame((start + fraction) * turns / segments)
}

function track({ vertex, triangle }) {
  // One continuous enamel ribbon. A lighter thread marks the delivery path.
  const profile = []
  for (const side of [1, -1]) {
    const add = (u, v, a, b, color) => profile.push([u * side, v * side, a * side, b * side, color])
    for (const sign of [-1, 1]) {
      for (let i = 0; i <= 5; i++) {
        const angle = (i / 5 + (sign < 0 ? -1 : 0)) * Math.PI / 2
        const a = Math.cos(angle)
        const b = Math.sin(angle)
        add(28 + 5 * a, sign * 4 + 5 * b, a, b, silver)
      }
    }
    for (const [width, color] of [[27, ceramic], [25, sapphire], [2, sapphire], [0, led],
      [-2, sapphire], [-25, sapphire], [-27, ceramic]]) {
      add(width, 9 + (27 - Math.abs(width)) * .04, 0, 1, color)
    }
  }
  const size = profile.length
  for (let i = 0; i < segments; i++) {
    const { point } = frame(i * turns / segments)
    const center = point(0, 0)
    const tint = Math.max(0, center[0] / 207) ** 3
    const enamel = [16, 8, 0].reduce((value, shift) => {
      const blue = (sapphire >> shift) & 255
      const violet = (iris >> shift) & 255
      return value | (Math.round(blue + (violet - blue) * tint) << shift)
    }, 0)
    for (const [u, v, a, b, color] of profile) {
      const normal = point(a, b).map((n, j) => n - center[j])
      vertex(point(u, v), normal, color === sapphire ? enamel : color, 'glass')
    }
  }
  for (let i = 0; i < segments; i++) {
    const row = i * size
    const next = ((i + 1) % segments) * size
    for (let j = 0; j < size; j++) {
      const k = (j + 1) % size
      triangle(row + j, row + k, next + j)
      triangle(row + k, next + k, next + j)
    }
  }
}

export function buildDelivery(mesh, model) {
  const { box } = mesh
  if (model === 'delivery-track') return track(mesh)
  if (model === 'delivery-signal') {
    box(0, 0, 0, 12, 4, 3, 1.4, pulse, 'light')
  } else if (model === 'delivery-image') {
    box(0, 0, -11, 39, 37, 9, 4, casing, 'glass')
    box(0, 0, -6, 37, 35, 3, 1.5, led, 'light')
    box(0, 0, 5, 40, 38, 22, 6, ceramic)
    for (const x of [-5, 5]) box(x, 0, 16, 5, 21, 2, 1, sapphire, 'glass')
  }
}

export function drawDelivery(draw, time, selection) {
  draw('delivery-track')
  // Both application images travel the same path with the same release.
  for (const offset of [0, .43]) {
    const progress = time / 9 + .125 + offset
    const packet = lane(progress)
    // Emphasize the selected stage without jumping the packet ahead on click.
    const emphasis = Math.max(0, Math.cos((progress - .125 - selection / 4) * turns)) ** 12
    draw('delivery-image', ...packet.point(0, 29 + 7 * emphasis), 1, ...packet.angles, emphasis * .5)
    for (let i = 0; i < 4; i++) {
      const signal = lane(progress - .024 - i * .015)
      draw('delivery-signal', ...signal.point(0, 13), 1 - i * .13, ...signal.angles)
    }
  }
}
