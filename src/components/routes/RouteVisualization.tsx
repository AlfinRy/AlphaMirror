import { useRoutes } from '../../lib/api'
import { Badge } from '../ui/Badge'
import { Skeleton } from '../ui/Skeleton'
import { truncateTxHash } from '../../lib/utils'

export function RouteVisualization() {
  const { data: routes, isLoading } = useRoutes()

  if (isLoading) {
    return (
      <div className="animate-fade-in">
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
          <h2 className="font-serif text-lg italic text-ink">Uniswap routes</h2>
          <span className="font-mono text-[10px] text-muted tracking-wider">Last 3 executions</span>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-line-strong rounded-sm p-5 bg-warm">
              <Skeleton variant="rect" className="h-24 w-full" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Uniswap routes</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">Last 3 executions</span>
      </div>

      <div className="space-y-4">
        {routes?.map((route) => (
          <div
            key={route.id}
            className="border border-line-strong rounded-sm p-5 bg-warm"
          >
            {/* Header */}
            <div className="flex justify-between items-baseline mb-3.5">
              <span className="font-mono text-[11px] text-muted">
                {route.token} · EXECUTED {route.timestamp}
              </span>
              <Badge variant="exec">TX {truncateTxHash(route.txHash)}</Badge>
            </div>

            {/* Route Path */}
            <div className="flex items-center gap-1.5 flex-wrap mb-3.5">
              {route.path.map((node, index) => (
                <div key={index} className="flex items-center">
                  {/* Node */}
                  <div className="font-mono text-[11px] font-medium px-3 py-1.5 bg-paper border border-line-strong rounded-sm text-ink">
                    {node.token}
                  </div>

                  {/* Fee Tag */}
                  {node.fee && (
                    <span className="font-mono text-[9px] px-1.5 py-0.5 text-muted bg-line rounded-sm ml-1.5">
                      {node.fee}
                    </span>
                  )}

                  {/* Arrow */}
                  {index < route.path.length - 1 && (
                    <span className="font-mono text-[10px] text-muted mx-1">→</span>
                  )}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex gap-6 pt-3.5 border-t border-line">
              <div>
                <div className="text-[10px] text-muted mb-0.5 font-mono tracking-wider">AMOUNT IN</div>
                <div className="font-mono text-[13px] text-ink font-medium">{route.stats.amountIn}</div>
              </div>
              <div>
                <div className="text-[10px] text-muted mb-0.5 font-mono tracking-wider">AMOUNT OUT</div>
                <div className="font-mono text-[13px] text-ink font-medium">{route.stats.amountOut}</div>
              </div>
              <div>
                <div className="text-[10px] text-muted mb-0.5 font-mono tracking-wider">SLIPPAGE</div>
                <div className="font-mono text-[13px] text-ink font-medium">{route.stats.slippage}</div>
              </div>
              <div>
                <div className="text-[10px] text-muted mb-0.5 font-mono tracking-wider">GAS FEE</div>
                <div className="font-mono text-[13px] text-green font-medium">{route.stats.gasFee}</div>
              </div>
              <div>
                <div className="text-[10px] text-muted mb-0.5 font-mono tracking-wider">SOURCE</div>
                <div className="font-mono text-[13px] text-ink font-medium">{route.stats.source}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
