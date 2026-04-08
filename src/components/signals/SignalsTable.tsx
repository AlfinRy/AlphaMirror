import { useSignals } from '../../lib/api'
import { Badge } from '../ui/Badge'
import { Skeleton } from '../ui/Skeleton'

export function SignalsTable() {
  const { data: signals, isLoading } = useSignals()

  if (isLoading) {
    return (
      <div className="animate-fade-in">
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
          <h2 className="font-serif text-lg italic text-ink">Live signals</h2>
          <span className="font-mono text-[10px] text-muted tracking-wider">All signals · Today</span>
        </div>
        <div className="border border-line-strong rounded-sm overflow-hidden">
          <div className="px-4 py-3 bg-warm">
            <Skeleton variant="text" className="w-48" />
          </div>
          <div className="p-4 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} variant="rect" className="h-12 w-full" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Live signals</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">All signals · Today</span>
      </div>

      <div className="border border-line-strong rounded-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-line-strong">
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Time
              </th>
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Token
              </th>
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Wallet
              </th>
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Wallet PnL
              </th>
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Size
              </th>
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Risk
              </th>
              <th className="font-mono text-[9px] tracking-widest text-muted uppercase text-left px-4 py-2.5">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {signals?.map((signal) => (
              <tr key={signal.id} className="border-b border-line last:border-b-0">
                <td className="px-4 py-3 font-mono text-[12px] text-muted">
                  {signal.timestamp}
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-sm font-mono text-ink">{signal.token}</div>
                </td>
                <td className="px-4 py-3 font-mono text-[11px] text-muted">
                  {signal.wallet}
                </td>
                <td className={`px-4 py-3 font-mono text-[12px] ${signal.walletPnL.startsWith('+') ? 'text-green' : 'text-accent'}`}>
                  {signal.walletPnL}
                </td>
                <td className="px-4 py-3 font-mono text-[12px] text-ink">
                  ${signal.size}
                </td>
                <td className="px-4 py-3">
                  <Badge variant={`risk-${signal.risk.toLowerCase() as 'low' | 'med' | 'high'}`}>
                    {signal.risk}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={signal.status === 'EXECUTED' ? 'exec' : 'skip'}>
                    {signal.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
