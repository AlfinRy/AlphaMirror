import { useSignals } from '../../lib/api'
import { Badge } from '../ui/Badge'
import { Skeleton } from '../ui/Skeleton'

interface RecentSignalsProps {
  limit?: number
}

export function RecentSignals({ limit = 5 }: RecentSignalsProps) {
  const { data: signals, isLoading } = useSignals()

  if (isLoading) {
    return (
      <div>
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
          <h2 className="font-serif text-lg italic text-ink">Recent signals</h2>
          <span className="font-mono text-[10px] text-muted tracking-wider">Auto-refresh 30s</span>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3 py-3 border-b border-line">
              <Skeleton variant="rect" className="h-10 flex-1" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const recentSignals = signals?.slice(0, limit) || []

  return (
    <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Recent signals</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">Auto-refresh 30s</span>
      </div>

      <div className="space-y-0">
        {recentSignals.map((signal) => (
          <div
            key={signal.id}
            className="flex items-center gap-3 py-3 border-b border-line last:border-b-0"
          >
            {/* Token Info */}
            <div className="flex-1">
              <div className="font-medium text-sm font-mono text-ink">{signal.token}</div>
              <div className="text-[11px] text-muted mt-0.5">{signal.pair}</div>
            </div>

            {/* Action Badge */}
            <Badge variant="buy">BUY</Badge>

            {/* Risk Badge */}
            <Badge variant={`risk-${signal.risk.toLowerCase() as 'low' | 'med' | 'high'}`}>
              {signal.risk}
            </Badge>

            {/* Status Badge */}
            <Badge variant={signal.status === 'EXECUTED' ? 'exec' : 'skip'}>
              {signal.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
