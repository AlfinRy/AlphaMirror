import { useWallets } from '../../lib/api'
import { useToggleFollow } from '../../lib/api'
import { Button } from '../ui/Button'
import { Skeleton } from '../ui/Skeleton'

export function WalletList() {
  const { data: wallets, isLoading } = useWallets()
  const toggleFollow = useToggleFollow()

  const handleToggleFollow = (address: string, following: boolean) => {
    toggleFollow.mutate({ address, following })
  }

  if (isLoading) {
    return (
      <div className="animate-fade-in">
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
          <h2 className="font-serif text-lg italic text-ink">Smart money wallets</h2>
          <span className="font-mono text-[10px] text-muted tracking-wider">Ranked by 7d PnL · OnchainOS signal</span>
        </div>
        <div className="space-y-0">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-line">
              <Skeleton variant="rect" className="h-12 w-full" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Smart money wallets</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">Ranked by 7d PnL · OnchainOS signal</span>
      </div>

      <div className="flex flex-col gap-0">
        {wallets?.map((wallet) => (
          <div
            key={wallet.address}
            className="flex items-center justify-between py-3 border-b border-line gap-3 last:border-b-0"
          >
            {/* Rank */}
            <div className="font-serif text-xl italic text-line-strong min-w-[28px] leading-none">
              {wallet.rank}
            </div>

            {/* Address */}
            <div className="font-mono text-[11px] text-ink flex-1">
              {wallet.address}
            </div>

            {/* Stats */}
            <div className="text-right">
              <div className="font-mono text-[12px] text-green font-medium">
                +${(wallet.pnl / 1000).toFixed(1)}K
              </div>
              <div className="text-[10px] text-muted mt-0.5">
                Win rate {wallet.winRate}% · {wallet.trades} trades
              </div>
            </div>

            {/* Follow Button */}
            <Button
              variant={wallet.following ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => handleToggleFollow(wallet.address, wallet.following ?? false)}
              className="whitespace-nowrap"
            >
              {wallet.following ? 'Following' : 'Follow'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
