// Each mark is centered on the same 96 × 80 canvas.
const blue = 'var(--color-primary)'
const paper = 'var(--cover-paper)'

export function Subway() {
  return (
    <>
      <path d="M-12 13h6l-9 13h-7zm24 0H6l9 13h7z" />
      <rect x="-22" y="-26" width="44" height="45" rx="11" />
      <path d="M-22 1v-16a11 11 0 0 1 11-11h22a11 11 0 0 1 11 11V1z" fill={blue} />
      <rect x="-16" y="-17" width="32" height="13" rx="4" fill={paper} />
      <circle cx="-12" cy="10" r="2.6" fill={paper} />
      <circle cx="12" cy="10" r="2.6" fill={paper} />
    </>
  )
}

export function VirtualMachine() {
  return (
    <>
      <path d="M0-28 25-14 0 0-25-14Z" fill={blue} />
      <path d="M-26-10-2 3.5V30L-26 16.5Z" />
      <path d="M26-10 2 3.5V30L26 16.5Z" fill={blue} opacity=".55" />
    </>
  )
}

export function Delivery() {
  return (
    <g fill="none" strokeWidth="10" strokeLinecap="round">
      <path d="M-19-17C-6-17 6 17 19 17a17 17 0 1 0 0-34C6-17-6 17-19 17a17 17 0 1 1 0-34" stroke="currentColor" />
      <path d="M-19 17C-6 17 6-17 19-17" stroke={blue} />
    </g>
  )
}

export function Power() {
  return (
    <>
      <path d="M-1-29h20L2-5h18L-12 30l6-23h-15Z" />
      <path d="M-1-29h20L2-5-21 7Z" fill={blue} />
    </>
  )
}

export function Broadcast() {
  return (
    <>
      <path d="M-19-21Q-19-30-11-25L24-5Q33 0 24 5L-11 25Q-19 30-19 21Z" />
      <path d="M-19-21Q-19-30-11-25L24-5Q33 0 24 5L17 9Z" fill={blue} />
    </>
  )
}

export function Park() {
  return (
    <>
      <path d="M-34 21-8-23 18 21Z" fill={blue} />
      <path d="M6-7 13-19 37 21H23Z" />
    </>
  )
}

export function Building() {
  return (
    <>
      <path d="M-20-18 5-29V26H-20Z" />
      <path d="M9-14 23-8V26H9Z" fill={blue} />
      <path d="M-13-10h11M-13 0h11M-13 10h11" stroke={paper} strokeWidth="3" />
    </>
  )
}

export function Chat() {
  return (
    <>
      <path d="M-7 19H7a21 21 0 0 0 0-42H-7a21 21 0 0 0-21 21q0 10 8 16l-2 13z" fill={blue} />
      <circle cx="-11" cy="-2" r="3" fill={paper} />
      <circle cy="-2" r="3" fill={paper} />
      <circle cx="11" cy="-2" r="3" fill={paper} />
    </>
  )
}
