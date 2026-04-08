import { useMetrics } from '../../lib/api'
import { Skeleton } from '../ui/Skeleton'

export function Metrics() {
  const { data: metrics, isLoading } = useMetrics()

  if (isLoading) {
    return (
      <div className="grid grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-sm overflow-hidden mb-9">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-paper p-5.5 relative overflow-hidden">
            <Skeleton variant="text" className="w-20 mb-2.5" />
            <Skeleton variant="text" className="w-16 h-8 mb-1.5" />
            <Skeleton variant="text" className="w-24" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-sm overflow-hidden mb-9">
      {metrics?.map((metric, index) => (
        <div
          key={metric.label}
          className="bg-paper p-5.5 relative overflow-hidden animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* Background Number */}
          <div className="absolute top-4 right-4.5 font-serif italic text-[36px] text-line leading-none pointer-events-none">
            {metric.index}
          </div>

          {/* Label */}
          <div className="font-mono text-[9px] tracking-widest text-muted uppercase mb-2.5">
            {metric.label}
          </div>

          {/* Value */}
          <div
            className={`font-serif text-[32px] leading-none text-ink ${
              metric.trend === 'up' ? 'text-green' : ''
            }`}
          >
            {metric.value}
          </div>

          {/* Subtext */}
          {metric.sub && (
            <div className="text-[11px] text-muted mt-1.5">{metric.sub}</div>
          )}
        </div>
      ))}
    </div>
  )
}
