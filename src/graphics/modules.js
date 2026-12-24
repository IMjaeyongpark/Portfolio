import { casing, ink, led, pulse, signal } from './palette.js'

// A cutaway Hyper-V host. The eight blocks refer to the VM count across
// all three projects, not to a particular physical hardware configuration.
const ceramic = 0xdde0e3
const edge = 0xa8adb4

export function buildHost({ box }, model) {
  switch (model) {
    case 'host':
      box(0,-10,0,242,16,164,7,0x5e6062)
      box(0,0,0,250,31,172,9,ceramic)
      box(0,12,0,245,6,167,2.6,edge)
      box(0,16,0,236,3,159,1.4,ink,'matte')
      box(0,18,0,232,2,156,.9,0x90d5ff,'light')
      box(0,-.5,85,228,18,4,1.9,ink,'matte')
      for (let i=0; i<36; i++) {
        box(-105+i*4,-1,87.4,1,12,1,0,0x585d60)
      }
      for (let i=0; i<4; i++) {
        box(50+i*10,-.5,87.4,6,6,1.2,.6,i ? led : pulse,'light')
      }
      box(101,-.5,87.4,9,9,2,1,edge)
      for (let i=0; i<21; i++) {
        box(125,0,-62+i*5,1,10,1.8,0,0x242629,'matte')
      }
      break
    case 'board':
      box(0,-6,0,226,8,154,3.8,0x62666c)
      box(0,0,0,227,5,155,2.3,casing,'glass')
      box(0,4,0,221,5,150,2,0x202427)
      box(0,7,0,136,3,133,1,0xc9cccf)
      box(0,9,0,132,3,129,1,ink,'matte')
      for (const side of [-1,1]) {
        for (let i=0; i<16; i++) {
          const z = (i-7.5)*8
          box(side*86,6.7,z,33,.7,1,0,i%3 ? 0x7d8589 : led,'light')
          box(side*103,7,z,3,1.5,3,.5,edge)
        }
        for (let i=0; i<5; i++) {
          box(side*86,10,24*i-48,14,7,16,1.2,0x373b40)
          box(side*86,14,24*i-48,12,1.5,13,.6,ceramic)
        }
      }
      break
    case 'socket':
      box(0,-2,0,131,6,131,2,edge)
      box(0,0,0,128,5,128,2,0x404446,'glass')
      box(0,3,0,118,2,118,1,led,'light')
      break
    case 'vm':
      box(0,0,0,53,53,53,5.8,casing,'glass')
      box(0,-13,26.5,22,2.2,1.6,.7,led,'light')
      box(-15,-13,26.5,3,2.5,1.6,.7,ceramic,'light')
      box(26.5,-13,0,1.6,2.2,22,.7,led,'light')
      break
    case 'signal':
      box(0,0,0,2,10,2,1,signal,'light')
      break
  }
}

export function drawHost(draw, time, selection) {
  const yaw = -.64 + .19 * Math.sin(time * .68)
  const pitch = .421 + .038 * Math.sin(time * .85)
  const weight = index => Math.max(0, 1 - Math.abs(selection - index))
  const open = .5 - .5 * Math.cos(time * 1.26)
  const float = 3 * Math.sin(time * 1.6)
  // Transform every part about the same origin, including the pieces
  // separating in local coordinates during the provisioning cycle.
  function place(name, x, y, z, light = 0) {
    const depth = z*Math.cos(yaw) - x*Math.sin(yaw)
    draw(name, x*Math.cos(yaw) + z*Math.sin(yaw),
      float + y*Math.cos(pitch) - depth*Math.sin(pitch),
      y*Math.sin(pitch) + depth*Math.cos(pitch), 1, yaw, pitch, 0, light)
  }
  place('host',0,-76,0,weight(0)*.65)
  place('board',0,-44+7*open,0,weight(1))
  place('socket',0,-25+10*open,0,weight(3))
  for (let i = 0; i < 8; i++) {
    const layer = i >> 2
    const x = i%2 ? 1 : -1
    const z = (i & 2) ? 1 : -1
    const lift = .5 - .5 * Math.cos(time*1.26 - (i%4)*.32)
    const radius = 28.5 + lift * (10 + 4*weight(2))
    const y = 11 + layer*57 + open*10 + lift*(6 + layer*15)
    const brightness = Math.pow(.5 + .5 * Math.cos(time*2.52-i*.78), 6)
    place('vm',x*radius,y,z*radius, .57*brightness + .3*weight(2))
  }
  for (const x of [-1,1]) {
    for (let i=0; i<7; i++) {
      const t = (time * .68 + i*.37) % 1
      place('signal', x*(90+i*3), -28 + (95 + (i%3)*18)*t, (i-3)*14)
    }
  }
}
