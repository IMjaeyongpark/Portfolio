import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { projects } from '../data/projects'
import { projectFlows } from '../data/projectFlows'
import Icon from './Icon'
import './ProjectMap.css'

const flows = projectFlows.map(flow => ({
  ...flow, project: projects.find(project => project.slug === flow.slug),
})).filter(flow => flow.project)

function Scene({ flow, selected }) {
  const canvas = useRef(null)
  const motion = useRef(null)
  const current = useRef(null)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    let disposed = false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreference = () => setPaused(reduced.matches)
    reduced.addEventListener('change', onPreference)
    import('../graphics/mapMotion').then(({ mountMap }) => {
      if (disposed) return
      motion.current = mountMap(canvas.current, setReady)
      motion.current?.display(...current.current)
    }).catch(error => {
      if (import.meta.env.DEV) console.warn('3D preview unavailable', error)
    })
    return () => {
      disposed = true
      reduced.removeEventListener('change', onPreference)
      motion.current?.dispose()
      motion.current = null
    }
  }, [])

  useEffect(() => {
    current.current = [flow.layout, selected, !paused]
    motion.current?.display(...current.current)
  }, [flow.layout, selected, paused])

  function point(event) {
    if (paused || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    motion.current?.point((event.clientX - rect.left)/rect.width - .5, (event.clientY - rect.top)/rect.height - .5)
  }

  return (
    <div className="flow-stage" data-layout={flow.layout}>
      <canvas aria-hidden="true" ref={canvas} onPointerMove={point} onPointerLeave={() => motion.current?.point()} />
      {!ready && <div aria-hidden="true" className="flow-still" data-selection={selected} />}
      {ready && (
        <button type="button" className="flow-play focus-ring pressable" onClick={() => setPaused(!paused)}
          aria-label={paused ? '3D 모션 재생' : '3D 모션 일시 정지'}>
          {paused ? <Play aria-hidden="true" size={15} fill="currentColor" /> : <Pause aria-hidden="true" size={15} fill="currentColor" />}
        </button>
      )}
    </div>
  )
}

export default function ProjectMap() {
  const [slug, setSlug] = useState(flows[0]?.slug)
  const flow = flows.find(item => item.slug === slug) || flows[0]
  const [selected, setSelected] = useState(flow?.initial)
  if (!flow) return null
  const { project } = flow
  const node = flow.nodes[selected]
  const evidence = node.source && project.evidence?.find(item => item.id === node.source && item.available !== false)
  const link = `/projects/${project.slug}#detail-${flow.section}`

  return (
    <section className="project-map" aria-label="프로젝트별 구현 흐름">
      <div role="group" aria-label="구성도 선택" className="flow-switch segmented-control">
        {flows.map(item => (
          <button type="button" key={item.slug} className="focus-ring"
            aria-pressed={flow === item}
            onClick={() => { setSlug(item.slug); setSelected(item.initial) }}>
            <Icon name={item.icon} size={16} />{item.label}
          </button>
        ))}
      </div>
      <Scene flow={flow} selected={selected} />
      <div key={flow.slug} className="flow-steps" role="group"
        style={{ '--step-count': flow.nodes.length, '--active-step': selected }}
        aria-label={flow.layout === 'failover' ? '활성 서버 전환 예시' : `${flow.label} 구성 요소별 설명`}>
        {flow.nodes.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={selected === index} className="focus-ring" aria-controls="flow-caption" onClick={() => setSelected(index)}>
            {label}{flow.layout === 'failover' && <span>{selected === index ? '활성' : '대기'}</span>}
          </button>
        ))}
      </div>
      <div className="flow-caption" id="flow-caption">
        <div aria-live="polite" aria-atomic="true">
          <h2><span>{project.experience}</span> {flow.caption || project.title}</h2>
          <p key={flow.slug + selected}>{node.text}</p>
        </div>
        <div className="flex flex-wrap gap-x-5">
          <a href={link} className="focus-ring text-link font-semibold text-accent">
            {flow.section === 'troubleshooting' ? '트러블슈팅 보기' : '주요 구현 보기'}<Icon name="arrow" size={16} />
          </a>
          {evidence && <a className="focus-ring text-link" href={evidence.url} target="_blank" rel="noreferrer">
            {evidence.shortLabel}<Icon name="external" size={14} /><span className="sr-only"> (새 탭에서 열기)</span>
          </a>}
        </div>
      </div>
    </section>
  )
}
