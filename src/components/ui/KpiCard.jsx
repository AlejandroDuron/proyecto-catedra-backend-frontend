import Sparkline from './Sparkline'
import DeltaBadge from './DeltaBadge'

export default function KpiCard({ title, value, icon, sparklineData, sparklineColor, delta, deltaLabel, size = 'large' }) {
  const isLarge = size === 'large'

  return (
    <div className={`bg-surface-card rounded-xl relative overflow-hidden ${isLarge ? 'p-6' : 'p-5'}`}>
      {/* Icon circle */}
      <div className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center">
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>

      {/* Content */}
      <div className={isLarge ? 'mt-12' : 'mt-6'}>
        <h3 className="text-base font-medium text-primary flex items-center gap-2">
          {title}
          <span className="material-symbols-outlined text-[14px] text-text-muted">help</span>
        </h3>
        <div className={`leading-none font-bold tracking-tighter my-2 ${isLarge ? 'text-[56px]' : 'text-[30px]'}`}>
          {value}
        </div>
        {delta !== undefined && <DeltaBadge value={delta} label={deltaLabel} />}
      </div>

      {/* Sparkline */}
      {sparklineData && (
        <Sparkline data={sparklineData} color={sparklineColor} />
      )}
    </div>
  )
}
