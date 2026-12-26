export default function ProjectOutcome({ outcome, className = '' }) {
  if (!outcome) return null

  return (
    <dl className={`project-outcome ${className}`}>
      <dt>주요 결과</dt>
      <dd className="text-base leading-7 font-medium text-ink">{outcome}</dd>
    </dl>
  )
}
