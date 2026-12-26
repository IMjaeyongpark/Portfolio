import { useLayoutEffect, useRef, useState } from 'react'
import { Minus, Plus, X, ZoomIn } from 'lucide-react'
import './DiagramViewer.css'

const scales = [1, 1.5, 2, 3, 4, 6, 8]

export default function DiagramViewer({ src, alt, children }) {
  const trigger = useRef(null)
  const dialog = useRef(null)
  const viewport = useRef(null)
  const center = useRef([.5, .5])
  const [step, setStep] = useState(null)

  function zoom(next) {
    if (!scales[next] || next === step) return
    const view = viewport.current
    const image = view.querySelector('img')
    if (!image?.naturalWidth) return
    // Keep the same point in the diagram under the center of the viewport.
    center.current = [
      (view.scrollLeft + view.clientWidth / 2 - image.offsetLeft) / image.offsetWidth,
      (view.scrollTop + view.clientHeight / 2 - image.offsetTop) / image.offsetHeight,
    ]
    setStep(next)
  }

  useLayoutEffect(() => {
    if (step === null) return
    const view = viewport.current
    const image = view.querySelector('img')
    const [x, y] = center.current
    view.scrollLeft = x * image.offsetWidth - view.clientWidth / 2
    view.scrollTop = y * image.offsetHeight - view.clientHeight / 2
  }, [step])

  function open() {
    setStep(0)
    dialog.current.showModal()
    viewport.current.focus({ preventScroll: true })
  }

  function handleKey(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (event.key === '+' || event.key === '=') zoom(step + 1)
    if (event.key === '-') zoom(step - 1)
    if (event.key === '0') zoom(0)
  }

  return (
    <>
      <button type="button" ref={trigger} className="diagram-trigger focus-ring" onClick={open}
        aria-haspopup="dialog" aria-label={`${alt} 확대 보기`}>
        {children}
        <span aria-hidden="true"><ZoomIn size={19} /></span>
      </button>
      <dialog ref={dialog} className="diagram-viewer" aria-label="이미지 확대 보기" onKeyDown={handleKey}
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}
        onClose={() => { setStep(null); trigger.current.focus({ preventScroll: true }) }}>
        <div className="diagram-toolbar">
          <span className="hidden truncate text-sm font-semibold sm:block">{alt}</span>
          <button type="button" className="focus-ring" aria-label="축소" disabled={!step} onClick={() => zoom(step - 1)}><Minus size={18} /></button>
          <output aria-label="확대 배율">{scales[step]}×</output>
          <button type="button" className="focus-ring" aria-label="확대" disabled={step === scales.length - 1} onClick={() => zoom(step + 1)}><Plus size={18} /></button>
          <button type="button" className="focus-ring" onClick={() => zoom(0)}>화면 맞춤</button>
          <button type="button" className="focus-ring" aria-label="이미지 닫기" onClick={() => dialog.current.close()}><X size={20} /></button>
        </div>
        <div className="diagram-viewport focus-ring" tabIndex={0} ref={viewport} role="region" aria-label="이미지 탐색 영역">
          {step !== null && <img src={src} alt={alt} style={{ '--zoom': scales[step] }}
            onLoad={({ currentTarget: image }) => image.style.setProperty('--ratio', image.naturalWidth / image.naturalHeight)} />}
        </div>
      </dialog>
    </>
  )
}
