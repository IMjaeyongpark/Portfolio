import { useId } from 'react'

// Keep the focal points in the middle of the 560 × 220 frame for narrow cards.
function Gradient({ id, colors, x = 0, y = 1 }) {
  return (
    <linearGradient id={id} x2={x} y2={y}>
      {colors.map((color, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />)}
    </linearGradient>
  )
}

function Sky({ cx, cy, radius = 0 }) {
  const id = useId()
  return (
    <>
      <defs>
        <Gradient id={id} colors={['#bcdaff', '#f0f5ff', '#f0ecff']} />
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#fff" stopOpacity=".64" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="560" height="220" fill={`url(#${id})`} />
      <ellipse cx={cx} cy={cy} rx="217" ry="145" fill={`url(#${id}-light)`} />
      {radius > 0 && <circle cx={cx} cy={cy} r={radius} fill="white" />}
    </>
  )
}

// Project the train's doors and windows onto the same receding side plane.
function TrainWindows() {
  const top = x => 104 - x * .096
  const bottom = x => 120 - x * .025
  return (
    <g fill="#214782" stroke="#eef8ff" strokeLinejoin="round" strokeWidth="2">
      {[[0, 29], [35, 50], [56, 90], [99, 117], [125, 165], [179, 202], [211, 251], [259, 282]].map(([a, b], i) => (
        <g key={a}>
          <path d={`M${a} ${top(a)} L${b} ${top(b)} V${bottom(b)} L${a} ${bottom(a)} Z`} />
          {i % 2 ? (
            <path d={`M${(a + b) / 2} ${top(a)} V${bottom(a)}`} />
          ) : (
            <path d={`M${a + 3} ${bottom(a) - 1} L${a + 14} ${top(a + 14) + 1} h11 L${a + 14} ${bottom(a) - 1}Z`}
              fill="#80b4ff" opacity=".5" stroke="none" />
          )}
        </g>
      ))}
    </g>
  )
}

export function Subway() {
  const id = useId()
  return (
    <>
      <Sky cx={372} cy={69} radius={44} />
      <defs>
        <Gradient id={`${id}-body`} colors={['#fff', '#f4f9ff', '#a8c3ec']} />
        <Gradient id={`${id}-glass`} x={.7} colors={['#153268', '#3764ac', '#122e60']} />
        <Gradient id={`${id}-nose`} x={1} y={.3} colors={['#2046af', '#3777f6', '#2858d8']} />
      </defs>
      <path d="M0 110Q96 61 190 105T370 99Q414 65 448 77T560 91V220H0Z" fill="#bfcdf6" />
      <path d="M435 81 438 42h2l3 39zM438 47V26" stroke="#6b8dc9" strokeWidth="2" fill="#6b8dc9" />
      <rect x="433" y="42" width="12" height="8" rx="2" fill="#5278b7" />
      <path d="M366 118Q400 108 425 82T474 93Q501 113 560 94V160H366Z" fill="#98b8ec" />
      <path d="M350 152v-42h40v13h18V99h13v18h9v-8h18v19h24V95h21v22h12V79h26v38h29v35Z" fill="#678fd0" />
      <path d="M0 152h560v68H0z" fill="#c4dcfc" />
      <path d="M415 207h78m-15-6h82M46 179h101m18 9h31" stroke="white" strokeWidth="2" opacity=".8" />

      <path d="M57 152h25v68H57zm266 15h41v53h-41z" fill="#6d93cf" />
      <path d="M57 152h10v68H57zm266 15h15v53h-15z" fill="#9dbaee" />
      <path d="M0 142 560 176v19L0 155z" fill="#577abf" />
      <path d="M0 141 560 172v14L0 149z" fill="#f3f8ff" />
      <path d="M0 137 560 167v7L0 142z" fill="#203965" />

      <path d="M0 129 362 141l-8 15L0 137z" fill="#152e5d" />
      <path d="M0 88 303 49h40l-50 97L0 133Z" fill={`url(#${id}-body)`} />
      <path d="M0 93 296 58v8L0 98Z" fill="#748af6" />
      <TrainWindows />
      <path d="M0 124 300 122v17L0 130Z" fill="#2858d8" />
      <path d="M94 76v61m78-71v75" stroke="#345c97" strokeWidth="3" />
      <path d="M284 77q0-28 23-28h37q22 0 28 25l12 47q6 29-19 29h-61q-20 0-20-20Z" fill="white" />
      <path d="M289 79q0-24 19-24h34q19 0 25 22l9 36q-19 5-46 5t-41-5Z" fill={`url(#${id}-glass)`} />
      <path d="M295 106 318 71h28l-26 39-25-2zm33 5 25-38 3 5-22 33z" fill="#a1ceff" opacity=".4" />
      <path d="M315 64h23" stroke="#e3f3ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M284 118q49 11 99 0 10 32-18 32h-61q-20 0-20-20Z" fill={`url(#${id}-nose)`} />
      <path d="m295 128 17 3 3 5-16-2zm79 0-17 3-3 5 16-2z" fill="white" />
    </>
  )
}

function CoolingTower({ id, x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-29 0H29Q18 57 47 107H-47Q-18 57-29 0Z" fill={`url(#${id}-tower)`} />
      <path d="M-29 0H29" stroke="#4368ca" strokeWidth="6" />
      <path d="M-29-3H29" stroke="#fff" strokeWidth="2" />
      <path d="M-45 105H45" stroke="#254f9b" strokeWidth="5" />
    </g>
  )
}

export function Power() {
  const id = useId()
  return (
    <>
      <Sky cx={195} cy={86} />
      <defs>
        <Gradient id={`${id}-tower`} x={1} y={0} colors={['#abbcf2', '#5575bb', '#96b8ee', '#edf7ff', '#fff']} />
        <Gradient id={`${id}-lake`} colors={['#ddebff', '#98bafa']} />
        <Gradient id={`${id}-hills`} colors={['#8299e2', '#bfd7ff']} />
      </defs>
      <path d="M0 100Q67 119 124 92T261 106T423 81Q471 58 560 86V166H0Z" fill="#b1c7f7" />
      <path d="M0 82Q89 84 147 128T304 119Q385 75 453 116Q503 142 560 99V162H0Z" fill={`url(#${id}-hills)`} />
      <path d="M166 39q8-14 22-11 25-32 55 1 26-5 38 15h-45q-7-10-24-5Z" fill="#fff" opacity=".74" />

      <path d="M-8 48Q80 104 162 83T384 60M444 60Q504 80 568 33M-8 73Q68 124 164 104T377 83M451 83Q508 110 568 70"
        stroke="#6082c8" strokeWidth="1.4" fill="none" />
      <CoolingTower id={id} x={188} y={80} size={.7} />
      <CoolingTower id={id} x={254} y={51} size={1} />
      <path d="M61 158v-10h60v-10h64v20zm213 0v-25h29v-16l27 15v-15l26 15v26Z" fill="#3866be" />
      <path d="M139 146h27m131-4h13m8 0h13m8 0h11" stroke="#daefff" strokeWidth="4" />
      <g stroke="#1b448c" strokeWidth="3" strokeLinejoin="round" fill="none">
        <path d="M392 159 407 77 414 32l7 45 15 82M410 50 384 60h60l-26-10M407 71l-30 12h74l-30-12" />
        <path d="M407 84 427 111h-26l32 37h-38l32-37M401 111l20-27" strokeWidth="2" />
      </g>
      <path d="M0 155h560v7H0z" fill="#2b529e" />
      <path d="M0 162h560v58H0z" fill={`url(#${id}-lake)`} />
      <path d="M169 162h125l-32 7 18 4-44 4 28 6-16 8-12-5 8-3-41-6 23-5-29-3z" fill="#fff" opacity=".57" />
      <path d="M42 178h130m35 16h42m47-17h110m9 9h145" stroke="white" strokeWidth="2" opacity=".7" />
      <path d="M0 184q121 8 183 36H0zm560-8q-48 15-98 14t-137 30h235z" fill="#3764b5" />
    </>
  )
}

function Pines({ x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[[-22, .6], [0, 1], [26, .78], [47, .44]].map(([left, scale]) => (
        <path key={left} transform={`translate(${left}) scale(${scale})`}
          d="M0-88Q-4-70-11-59l5-2-10 22 7-2-13 26 9-4-12 19h50L13-19l9 4L9-41l7 2L6-61l5 2Q4-70 0-88" />
      ))}
    </g>
  )
}

export function Park() {
  const id = useId()
  return (
    <>
      <Sky cx={344} cy={75} radius={51} />
      <defs>
        <Gradient id={`${id}-peak`} colors={['#6a85d6', '#d1e7ff']} />
        <Gradient id={`${id}-lake`} colors={['#e4f6ff', '#80aaef']} />
        <Gradient id={`${id}-ridge`} colors={['#3c63bb', '#749cf3']} />
      </defs>
      <path d="M0 82 55 66l56 14 37-19 55 36 92 18 61-27 25 2 56-35 77 29 46-28v109H0Z" fill="#b6baf1" />
      <path d="m66 151 104-71 18 1 32-22 12 2 26-32 25 24 8 18 12 1 39 36 33-13 58 67H66Z" fill={`url(#${id}-peak)`} />
      <path d="m258 29 25 24 8 18 12 1 39 36 40 35-80-35-13-18-13 3-8-23-19-14z" fill="#4c72bd" />
      <path d="m199 77 21-18 12 2 26-32 25 24 8 18-21-12-12-16-16 30-5-8-27 24 11-20Z" fill="#f9fbff" />
      <path d="M0 84q86 1 145 28t141 43q65-13 131-45t143-38v103H0Z" fill={`url(#${id}-ridge)`} />
      <path d="M0 158h560v62H0z" fill={`url(#${id}-lake)`} />
      <path d="M135 158h302q-98 9-143 38-59-24-159-38" fill="#86aef1" opacity=".66" />
      <path d="M150 174h119m49 1h65m-183 16h50m59 13h101" stroke="white" strokeWidth="2" opacity=".77" />
      <path d="M342 54q5 0 9 5 3-7 8-8m7 13q5 0 7 3 2-4 6-5" stroke="#36599f" fill="none" strokeWidth="2" strokeLinecap="round" />
      <g fill="#2d59a4">
        <Pines x={139} y={170} size={.58} />
        <Pines x={402} y={172} size={.7} />
        <path d="M0 125q116 1 230 48l-230 7zm560-16q-90 1-132 30t-103 36l235 7Z" />
      </g>
      <g fill="#183972">
        <Pines x={85} y={180} size={1.25} />
        <Pines x={454} y={184} size={1.15} />
        <path d="M0 150q55-1 110 19t183 51H0zm560 1q-67 9-141 35l79 6-121 28h183z" />
      </g>
    </>
  )
}

export function Chat() {
  const id = useId()
  return (
    <>
      <Sky cx={267} cy={80} />
      <defs>
        <Gradient id={`${id}-reply`} x={.85} colors={['#699aff', '#2858d8', '#5547cf']} />
        <Gradient id={`${id}-message`} x={.5} colors={['#fff', '#f8fbff', '#d9e6ff']} />
        <radialGradient id={`${id}-shadow`}>
          <stop stopColor="#254eb6" stopOpacity=".29" />
          <stop offset="1" stopColor="#254eb6" stopOpacity="0" />
        </radialGradient>
        <path id={`${id}-shape`} d="M0 35Q0 0 36 0h83q36 0 36 35v22q0 35-36 35H57l-29 18q-6 3-5-4l3-15Q0 86 0 57Z" />
      </defs>
      <path d="M0 89q74 3 155 56 114 74 262-15 76-47 143-49v139H0Z" fill="#c7d6ff" opacity=".48" />
      <path d="M0 124q143 84 295 35t265-39v100H0Z" fill="#fff" opacity=".44" />
      <ellipse cx="281" cy="189" rx="151" ry="18" fill={`url(#${id}-shadow)`} />
      <g transform="translate(144 53) rotate(-8)">
        <use href={`#${id}-shape`} y="5" fill="#afc7f6" />
        <use href={`#${id}-shape`} fill={`url(#${id}-message)`} stroke="white" strokeWidth="2" />
        <path d="M32 34h88M32 55h54" stroke="#789deb" strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="141" cy="80" rx="58" ry="35" fill={`url(#${id}-shadow)`} />
      </g>
      <g transform="translate(419 88) rotate(7) scale(-1 1)">
        <use href={`#${id}-shape`} y="5" fill="#263ebe" />
        <use href={`#${id}-shape`} fill={`url(#${id}-reply)`} stroke="#6089ff" strokeWidth="1.5" />
        {[46, 77, 108].map(x => <circle key={x} cx={x} cy="46" r="8" fill="white" />)}
      </g>
    </>
  )
}
