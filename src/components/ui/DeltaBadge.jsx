export default function DeltaBadge({ value, label }) {
  if (value === undefined || value === null) return null

  const isPositive = value >= 0
  const colorClass = isPositive ? 'text-green-text' : 'text-red'
  const arrow = isPositive ? 'arrow_upward' : 'arrow_downward'

  return (
    <div className="flex items-center gap-1.5">
      <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${colorClass}`}>
        <span className="material-symbols-outlined text-[12px]">{arrow}</span>
        {Math.abs(value)}%
      </span>
      {label && <span className="text-xs text-text-muted">{label}</span>}
    </div>
  )
}
