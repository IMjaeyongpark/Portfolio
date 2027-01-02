import { navigateSection } from '../sectionNavigation'
import Chapter from './Chapter'
import { portfolio } from '../data/portfolio'
import ProjectMap from './ProjectMap'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Intro() {
  const atTop = !window.location.hash || window.location.hash === '#top'

  return (
    <Chapter id="top" className="border-b border-line bg-panel text-ink" aria-labelledby="intro-name">
      <div className="page-container flex flex-col md:min-h-[calc(100svh-4rem-1px)] lg:min-h-[calc(100svh-1px)]">
        <div className={`hero-layout grid flex-1 content-center items-center md:grid-cols-[47%_53%] ${atTop ? 'hero-intro' : ''}`}>
          <div className="md:self-end">
            <h1 id="intro-name" className="hero-name hero-mask tracking-normal">
              <span>{portfolio.name}<span className="hero-dot" aria-hidden="true">.</span></span>
            </h1>
            <p className="hero-role hero-mask font-medium text-muted tracking-[-0.015em]"><span>{portfolio.role}</span></p>
          </div>
          <div className="md:self-start">
            <p className="hero-statement font-semibold tracking-[-0.02em]">
              {portfolio.intro.split('\n').map((line, index) => (
                <span className="hero-mask" key={index}><span>{line}</span></span>
              ))}
            </p>
            <p className="hero-copy mt-4 text-base leading-[1.75] text-muted">{portfolio.supportingText}</p>
            <div className="hero-actions flex flex-wrap items-center gap-3">
              <a href="#projects" onClick={navigateSection} className="focus-ring button-primary pressable">
                {portfolio.projectLinkLabel}<Icon name="arrow" size={18} className="rotate-90" />
              </a>
              {portfolio.github && (
                <a href={portfolio.github} target="_blank" rel="noreferrer" className="focus-ring text-link pressable hidden font-semibold text-ink lg:inline-flex">
                  GitHub<Icon name="diagonal" size={18} />
                  <span className="sr-only"> (새 탭에서 열기)</span>
                </a>
              )}
              {portfolio.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="focus-ring text-link pressable px-2 font-semibold text-ink lg:px-0">
                  {link.label}<Icon name="diagonal" size={18} />
                  <span className="sr-only"> (새 탭에서 열기)</span>
                </a>
              ))}
            </div>
          </div>
          <ProjectMap />
        </div>
        <Reveal animate>
          <aside aria-label={portfolio.focusTitle}>
            <ul className="experience-strip grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {portfolio.focusAreas.map((area) => (
                <li key={area.title}>
                  <a href={area.href} className="focus-ring group block h-full">
                    <span className="experience-badge mb-1.5 gap-1.5">
                      {area.icon && <Icon name={area.icon} size={16} />}{area.type}
                    </span>
                    <h2 className="flex items-center justify-between gap-2 text-[18px] font-semibold tracking-[-0.015em] group-hover:text-accent">
                      {area.title}<Icon name="diagonal" size={17} className="shrink-0 text-muted group-hover:text-accent" />
                    </h2>
                    <p className="mt-1.5 text-sm leading-[1.65] text-muted">{area.description}</p>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </Chapter>
  )
}
