import { useNavigate } from '@tanstack/react-router'
import { Button } from '../ui/Button'

export function Topbar() {
  const navigate = useNavigate()

  const handleRunAgent = () => {
    // Trigger agent run - this will integrate with OnchainOS skills
    navigate({ to: '/overview', search: { run: 'true' } })
  }

  return (
    <div className="border-b border-line-strong px-10 h-15 flex items-center justify-between bg-paper">
      {/* Breadcrumb */}
      <div className="font-mono text-[11px] tracking-wider text-muted">
        OVERVIEW / DASHBOARD
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        <span className="font-mono text-[10px] tracking-wider px-2.5 py-1 border border-line-strong rounded-sm text-muted">
          X LAYER MAINNET
        </span>
        <span className="font-mono text-[10px] tracking-wider px-2.5 py-1 border border-line-strong rounded-sm text-muted">
          UNISWAP V3
        </span>
        <Button onClick={handleRunAgent}>▶ RUN AGENT</Button>
      </div>
    </div>
  )
}
