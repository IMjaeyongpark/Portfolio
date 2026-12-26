import vertexShader from './module.vert.glsl?raw'
import fragmentShader from './module.frag.glsl?raw'
import { buildHost, drawHost } from './modules'
import { buildDelivery, drawDelivery } from './delivery'
import { buildFailover, drawFailover } from './failover'

const scenes = {
  provisioning: [buildHost, drawHost],
  pipeline: [buildDelivery, drawDelivery],
  failover: [buildFailover, drawFailover],
}
const profile = [-1, -.5, 0, 0, .5, 1]
const attributes = [3, 3, 3, 1]
const stride = attributes.reduce((a, b) => a + b)
const surfaces = { metal: 0, glass: 1, light: 2, matte: 3, tray: 4 }

function geometry(build, name) {
  const vertices = []
  const indices = []
  function vertex([x,y,z], [nx,ny,nz], color, material = 'metal') {
    const index = vertices.length / stride
    vertices.push(x,y,z, nx,ny,nz, (color >> 16 & 255) / 255, (color >> 8 & 255) / 255, (color & 255) / 255, surfaces[material])
    return index
  }
  function triangle(a, b, c) {
    indices.push(a, b, c)
  }

  // Bevels on adjacent faces share edge normals. Flat details skip the bevel.
  function box(x, y, z, w, h, d, radius, color, material) {
    const origin = [x, y, z]
    const inner = [w,h,d].map(length => length / 2 - radius)
    const samples = radius > 0 ? profile : [0,0]
    const size = samples.length
    for (let axis = 0; axis < 3; axis++) {
      const u = (axis + 1) % 3
      const v = (axis + 2) % 3
      for (const side of [-1, 1]) {
        for (let row = 0; row < size; row++) {
          for (let col = 0; col < size; col++) {
            const dir = []
            dir[axis] = side
            dir[u] = samples[col]
            dir[v] = samples[row]
            const length = Math.hypot(...dir)
            const normal = dir.map(a => a / length)
            const signs = []
            signs[axis] = side
            signs[u] = col < size / 2 ? -1 : 1
            signs[v] = row < size / 2 ? -1 : 1
            const pos = origin.map((value, i) => value + inner[i] * signs[i] + radius * normal[i])
            const a = vertex(pos, normal, color, material)
            if (row === 0 || col === 0) continue
            const b = a - size - 1
            if (side > 0) indices.push(b, b + 1, a, b, a, a - 1)
            else indices.push(b, a, b + 1, b, a - 1, a)
          }
        }
      }
    }
  }
  build({ box, vertex, triangle }, name)
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices) }
}

function upload(gl, build, name) {
  const { vertices, indices } = geometry(build, name)
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const points = gl.createBuffer()
  const elements = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, points)
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
  let offset = 0
  attributes.forEach((size, index) => {
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, stride * 4, offset * 4)
    offset += size
  })
  return {
    draw() {
      gl.bindVertexArray(vao)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0)
    },
    dispose() {
      gl.deleteVertexArray(vao)
      gl.deleteBuffer(points)
      gl.deleteBuffer(elements)
    },
  }
}

// Column-major rotation for both positions and surface normals.
function basis(yaw, pitch, roll) {
  const c = Math.cos(yaw), s = Math.sin(yaw)
  const a = Math.cos(pitch), b = Math.sin(pitch)
  const r = Math.cos(roll), t = Math.sin(roll)
  return [
    r*c-t*b*s, t*c+r*b*s, -a*s,
    -t*a, r*a, b,
    r*s+t*b*c, t*s-r*b*c, a*c,
  ]
}

export function createScene(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]]) {
    const stage = gl.createShader(type)
    gl.shaderSource(stage, source)
    gl.compileShader(stage)
    gl.attachShader(program, stage)
    gl.deleteShader(stage)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) console.warn(gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.CULL_FACE)
  gl.useProgram(program)
  const models = new Map()
  const location = key => gl.getUniformLocation(program, key)
  const camera = location('camera')
  const rotation = location('rotation')
  const highlight = location('highlight')
  const positionScale = location('positionScale')
  gl.uniform2f(location('halfSize'), 300, 180)

  let builder
  function draw(model, x=0, y=0, z=0, scale=1, yaw=0, pitch=0, roll=0, light=0) {
    if (!models.has(model)) models.set(model, upload(gl, builder, model))
    gl.uniform4f(positionScale, x, y, z, scale)
    gl.uniformMatrix3fv(rotation, false, basis(yaw, pitch, roll))
    gl.uniform1f(highlight, light)
    models.get(model).draw()
  }
  return {
    draw(layout, time, selection, yaw, pitch) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniformMatrix3fv(camera, false, basis(yaw, pitch, 0))
      const [build, render] = scenes[layout]
      builder = build
      render(draw, time, selection)
    },
    dispose() {
      models.forEach(model => model.dispose())
      gl.useProgram(null)
      gl.deleteProgram(program)
    },
  }
}
