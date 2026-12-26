import { navigateSection } from '../sectionNavigation'
import { portfolio } from '../data/portfolio'
import Icon from './Icon'

export default function Footer() {
  const topHref = window.location.pathname === '/' ? '#top' : '/#top'

  return (
    <footer className="border-t border-line bg-surface">
      <div className="page-container flex flex-col justify-between gap-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:py-12">
        <div>
          <p className="font-bold text-ink">
            {portfolio.name} <span className="block text-balance font-normal text-muted sm:ml-1 sm:inline">{portfolio.role}</span>
          </p>
          <p className="mt-1">{portfolio.homeCaption}</p>
          <p className="mt-1 text-[13px]">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <a className="focus-ring button-secondary self-start sm:self-auto" href={topHref} onClick={navigateSection}>맨 위로 <Icon name="arrow" size={16} className="-rotate-90" /></a>
      </div>
    </footer>
  )
}
