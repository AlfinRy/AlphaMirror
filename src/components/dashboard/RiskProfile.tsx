import { useRiskProfile } from '../../lib/api'
import { Skeleton } from '../ui/Skeleton'

export function RiskProfile() {
  const { data: riskItems, isLoading } = useRiskProfile()

  if (isLoading) {
    return (
      <div>
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
          <h2 className="font-serif text-lg italic text-ink">Risk profile</h2>
          <span className="font-mono text-[10px] text-muted tracking-wider">Current portfolio</span>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i}>
              <div className="flex justify-between items-baseline mb-1">
                <Skeleton variant="text" className="w-28" />
                <Skeleton variant="text" className="w-16" />
              </div>
              <Skeleton variant="rect" className="h-0.5 w-full" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const getLevelClasses = (level: string) => {
    switch (level) {
      case 'safe':
        return 'bg-green'
      case 'warn':
        return 'bg-yellow-600'
      case 'danger':
        return 'bg-accent'
      default:
        return 'bg-line'
    }
  }

  return (
    <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Risk profile</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">Current portfolio</span>
      </div>

      <div className="space-y-3">
        {riskItems?.map((item) => (
          <div key={item.label}>
            {/* Label Row */}
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-sm text-ink font-light">{item.label}</span>
              <span className="font-mono text-[11px] text-muted">{item.value}</span>
            </div>

            {/* Progress Bar */}
            <div className="h-0.5 bg-line rounded-sm overflow-hidden">
              <div
                className={`h-full rounded-sm transition-all duration-1000 ${getLevelClasses(item.level)}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
