// The subject stays near the center so narrow cards crop only the landscape.
function Sky({ sunX, sunY }) {
  return (
    <>
      <rect width="560" height="220" fill="#e3edfc" />
      <circle cx={sunX} cy={sunY} r="48" fill="white" opacity=".9" />
      <path fill="#d3e2f7" d="M0 91 49 76 86 85 147 72 209 102 269 90 324 105 422 80 463 88 512 66 560 72V220H0Z" />
      <path fill="#bdd2f1" d="M0 94 69 118 155 105 213 116 262 105 331 128 412 104 467 115 560 91V220H0Z" />
      <path fill="#eef5ff" d="M0 151h560v69H0z" />
    </>
  )
}

export function Subway() {
  return (
    <>
      <Sky sunX={363} sunY={73} />
      <g fill="#a8c2e8">
        <path d="M0 142V91h42v17h16v-4h28v25h25V93h18v12h36v22h44v17zm337 10v-43h27V94h15v36h18V92h22v18h14V81h35v35h32V95h19v23h17V90h24v62z" />
        <path d="M391 94q30-8 50-25l30 30zM438 71l2-47h2l2 47zM435 38h12v8h-12z" />
      </g>
      <path d="M0 144h560v19H0z" fill="#91add8" />
      <path d="M0 157h560v63H0z" fill="#cddff6" />
      <path d="M0 186h92m340 10h73m-24-9h79M85 208h166" stroke="#f3f8ff" strokeWidth="3" />
      <path d="M66 144h26v76H66zm306 21h41v55h-41z" fill="#91aad1" />
      <path d="m0 136 560 35v19L0 147z" fill="#6382af" />
      <path d="m0 139 560 37v7L0 144z" fill="#eef5ff" />
      <path d="m0 133 560 32v9L0 138z" fill="#263e65" />
      {/* A receding line of cars, with windows and doors on the same axis. */}
      <g transform="matrix(1 .055 0 1 0 0)">
        <path d="M0 75h300l47 8 9 53H0z" fill="#223b69" />
        <path d="M0 79 286 46h52l-21 81L0 128z" fill="#b1c6e7" />
        <path d="m0 84 289-32-2 67-287 6Z" fill="#f8fbff" />
        {[0, 66, 159].map((left, i) => (
          <g key={left} transform={`translate(${left} ${86-i*8}) scale(${[.55,.77,1][i]}) skewY(-5)`}>
            <rect width="120" height="9" fill="#537fdc" />
            {[8, 90].map(x => <rect key={x} x={x} y="12" width="21" height="49" rx="1.5" fill="#c4d7ee" />)}
            {[11, 93].map(x => <rect key={x} x={x} y="16" width="15" height="20" rx="2" fill="#435f8d" />)}
            <rect x="34" y="16" width="51" height="20" rx="2" fill="#344f7e" />
            <path d="m41 36 11-20h12L53 36z" fill="#607eaa" />
            <path d="M60 16v20M18 13v45M100 13v45" stroke="#f2f6fd" />
          </g>
        ))}
        <path d="m0 116 297-10v13L0 125z" fill="#4575db" />
        <path d="m65 76 1 53m92-64 1 64" stroke="#809aca" strokeWidth="3" />
        <path d="M282 48q7-5 17-5h43q14 0 17 13l9 47q2 20-14 24h-61q-13-2-13-15V64q0-12 2-16Z" fill="#f8fbff" />
        <path d="M286 64q0-14 14-14h41q11 0 13 12l7 32h-75Z" fill="#254472" />
        <path d="m291 90 16-26h40l5 26z" fill="#45679c" />
        <path d="m304 90 15-26h18l-16 26z" fill="#6385b6" />
        <path d="M311 57h19" stroke="#dcf3ff" strokeWidth="3" strokeLinecap="round" />
        <path d="M280 96h86q8 29-13 31h-57q-16 0-16-17z" fill="#3464cf" />
        <path d="M294 127h60l-6 10h-49z" fill="#324b78" />
        <path d="M289 104h12l4 5h-14zm57 0h13l-2 5h-15z" fill="#effbff" />
      </g>
    </>
  )
}

function Pylon({ x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill="none" stroke="#4067a4" strokeWidth="3" strokeLinejoin="round">
      <path d="M-20 118-7 49 0 0l7 49 13 69M-11 78l29 30h-36l29-30-18-29H7l-18 29h22" />
      <path d="M-5 20-28 30h56L5 20M-8 43l-30 10h76L8 43M0 8v40" />
    </g>
  )
}

function Tower({ x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-27 0h54q-10 61 16 106h-86Q-17 60-27 0" fill="#7798cb" />
      <path d="M-23 0H9q-8 61 9 106h-58Q-15 57-23 0" fill="#aec7e8" />
      <path d="M-26 0h15q3 67-10 106h-20Q-17 61-26 0" fill="#eef5ff" />
      <path d="M-28 0h56M-40 103h80" stroke="#486b9d" strokeWidth="5" />
    </g>
  )
}

export function Power() {
  return (
    <>
      <Sky sunX={214} sunY={73} />
      <path d="M0 139h181l28-22 27 23h80l62-13 63 10 119-22v45H0z" fill="#98b5df" />
      <g fill="none" stroke="#6689bd" strokeWidth="1.5">
        <path d="M-5 54Q58 107 124 82q95 66 237-18 107 52 202-14M-5 76q55 39 123 22 110 58 233-11 109 52 212-9" />
      </g>
      <Pylon x={142} y={63} size={.74} />
      <Tower x={306} y={75} size={.72} />
      <Tower x={242} y={48} size={1} />
      <path d="M121 154v-10h47v-8h35v18zm149 0v-24h33v-12l23 10v-10l22 10v26z" fill="#4871bb" />
      <path d="M280 135h17m14 0h8m10 0h8" stroke="#d4e9ff" strokeWidth="4" />
      <Pylon x={389} y={34} size={1.03} />
      <path d="M0 148h560v11H0z" fill="#395b96" />
      <path d="M0 159h560v61H0z" fill="#c4daf6" />
      <path d="M202 159h76l-25 6 16 6-26 3 12 5h-43l17-8-24-4 15-2z" fill="#eaf2ff" />
      <path d="M0 164h129m36 18h59m100 7h140m-65-17h161M95 207h150" stroke="#edf5ff" strokeWidth="3" />
      <path d="m0 186 143 34H0zm560-9-82 11-45 18-93 14h220z" fill="#6f94ca" />
    </>
  )
}

export function Park() {
  return (
    <>
      <Sky sunX={335} sunY={78} />
      <path d="M0 131 112 59l97 65 98-47 60 44 88-54 105 31v122H0Z" fill="#9dbbe4" />
      <path d="m93 164 91-78 30-2 46-54 33 49 20-4 94 97Z" fill="#7398ce" />
      <path d="m260 30 33 49 20-4 81 84-87-46-13 5-46-35-40 20 38-49Z" fill="#537bb8" />
      <path d="m212 87 48-57 23 34-22-12-10 15-6-7z" fill="#f4f8ff" />
      <path d="M0 95q102-4 219 61l42 32H0z" fill="#4973b8" />
      <path d="M560 92q-105 7-261 63l-97 28h358z" fill="#6593cf" />
      <path d="M0 170h560v50H0z" fill="#c6dffb" />
      <path d="M0 122q119 4 229 63l-71 7 146 28H0zm560-14q-95 20-191 68l68 4-105 40h228z" fill="#34598f" />
      {[80, 135, 172, 412, 438, 482].map((x, i) => (
        <path key={x} d="M0 0-9 21h5l-10 20h7l-12 21h38L7 41h7L4 21h5z" fill="#34598f"
          transform={`translate(${x} ${[73,107,134,125,93,83][i]}) scale(${[1.15,.97,.8,.9,1.25,1.2][i]})`} />
      ))}
    </>
  )
}

export function Chat() {
  return (
    <>
      <rect width="560" height="220" fill="#e2ecfc" />
      <circle cx="285" cy="180" r="167" fill="#edf4ff" />
      <path d="M174 49h116q21 0 21 21v48q0 22-21 22h-76l-41 26v-26q-20 0-20-22V70q0-21 21-21Z" fill="#acc5ed" />
      <path d="M174 42h116q21 0 21 21v48q0 22-21 22h-76l-41 26v-26q-20 0-20-22V63q0-21 21-21Z" fill="white" />
      <path d="M181 75h100m-100 22h56" stroke="#779ad4" strokeLinecap="round" strokeWidth="9" />
      <path d="M273 91h108q21 0 21 21v42q0 21-21 21v24l-35-24h-73q-21 0-21-21v-42q0-21 21-21Z" fill="#3156b3" />
      <path d="M273 84h108q21 0 21 21v42q0 21-21 21v24l-35-24h-73q-21 0-21-21v-42q0-21 21-21Z" fill="#4976db" />
      {[293, 326, 359].map(x => <circle key={x} cx={x} cy="126" r="8" fill="white" />)}
    </>
  )
}
