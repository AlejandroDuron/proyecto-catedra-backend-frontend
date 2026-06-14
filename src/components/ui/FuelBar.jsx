export default function FuelBar({ percentage }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-20 h-1.5 bg-surface-highest rounded-full overflow-hidden">
        <div
          className="bg-primary h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs text-text-secondary w-8">{percentage}%</span>
    </div>
  )
}
