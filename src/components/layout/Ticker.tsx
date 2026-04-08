import { useTickerItems } from '../../lib/api'
import { Skeleton } from '../ui/Skeleton'

export function Ticker() {
  const { data: tickerItems, isLoading } = useTickerItems()

  if (isLoading) {
    return (
      <div className="border-b border-line py-2 bg-warm overflow-hidden">
        <div className="flex gap-10 whitespace-nowrap px-4">
          <Skeleton variant="text" className="h-4 w-32" />
          <Skeleton variant="text" className="h-4 w-32" />
          <Skeleton variant="text" className="h-4 w-32" />
        </div>
      </div>
    )
  }

  const items = tickerItems || []
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items]

  return (
    <div className="border-b border-line py-2 bg-warm overflow-hidden">
      <div className="flex gap-10 whitespace-nowrap animate-ticker">
        {duplicatedItems.map((item, index) => (
          <span
            key={`${item.symbol}-${index}`}
            className="font-mono text-[10px] tracking-wider text-muted"
          >
            {item.symbol}{' '}
            {item.changeType !== 'neutral' && (
              <span className={item.changeType === 'up' ? 'text-green' : 'text-accent'}>
                {item.change}
              </span>
            )}
            {item.changeType === 'neutral' && <span>{item.change}</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
