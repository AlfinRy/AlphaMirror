import { createFileRoute } from '@tanstack/react-router'
import { Metrics, ExecutionFlow, RecentSignals, RiskProfile, AgentLog } from '../components/dashboard'

export const Route = createFileRoute('/overview')({
  component: OverviewPage,
})

function OverviewPage() {
  return (
    <div>
      <Metrics />
      <ExecutionFlow />

      {/* Two Column Section */}
      <div className="grid grid-cols-2 gap-9 mb-9">
        <RecentSignals />
        <RiskProfile />
      </div>

      <AgentLog />
    </div>
  )
}
