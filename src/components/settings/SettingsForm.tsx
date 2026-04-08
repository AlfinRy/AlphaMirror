import { useSettings } from '../../lib/api'
import { Input } from '../ui/Input'
import { Toggle } from '../ui/Toggle'
import { Button } from '../ui/Button'
import { Skeleton } from '../ui/Skeleton'

export function SettingsForm() {
  const { settings, updateSettings, isPending } = useSettings()

  if (isPending || !settings) {
    return (
      <div className="animate-fade-in">
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
          <h2 className="font-serif text-lg italic text-ink">Skill configuration</h2>
          <span className="font-mono text-[10px] text-muted tracking-wider">alpha-mirror skill.config</span>
        </div>

        <div className="grid grid-cols-2 gap-5 mb-9">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} variant="rect" className="h-16 w-full" />
          ))}
        </div>

        <Skeleton variant="rect" className="h-64 w-full mb-9" />
        <Skeleton variant="rect" className="h-10 w-32" />
      </div>
    )
  }

  const handleUpdate = (field: string, value: number | boolean) => {
    updateSettings({ [field]: value })
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
        <h2 className="font-serif text-lg italic text-ink">Skill configuration</h2>
        <span className="font-mono text-[10px] text-muted tracking-wider">alpha-mirror skill.config</span>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-2 gap-5 mb-9">
        <Input
          label="Budget (USDC)"
          type="number"
          value={settings.budgetUsdc}
          onChange={(e) => handleUpdate('budgetUsdc', Number(e.target.value))}
        />
        <Input
          label="Min Trader Rank"
          type="number"
          value={settings.minTraderRank}
          onChange={(e) => handleUpdate('minTraderRank', Number(e.target.value))}
        />
        <Input
          label="Max Slippage (%)"
          type="number"
          step="0.1"
          value={settings.maxSlippage}
          onChange={(e) => handleUpdate('maxSlippage', Number(e.target.value))}
        />
        <Input
          label="Scan Interval (sec)"
          type="number"
          value={settings.scanInterval}
          onChange={(e) => handleUpdate('scanInterval', Number(e.target.value))}
        />
        <Input
          label="Signal TTL (sec)"
          type="number"
          value={settings.signalTtl}
          onChange={(e) => handleUpdate('signalTtl', Number(e.target.value))}
        />
        <Input
          label="Min Pool Liquidity (USD)"
          type="number"
          value={settings.minPoolLiquidity}
          onChange={(e) => handleUpdate('minPoolLiquidity', Number(e.target.value))}
        />
      </div>

      {/* Risk Controls */}
      <div className="mb-9">
        <h3 className="font-serif text-lg italic text-ink mb-4">Risk controls</h3>
        <div className="border border-line-strong rounded-sm p-5 space-y-0">
          <ToggleRow
            name="Pre-execution security scan"
            description="Run okx-security on every token before trading"
            checked={settings.preExecutionSecurityScan}
            onChange={(checked) => handleUpdate('preExecutionSecurityScan', checked)}
          />
          <ToggleRow
            name="Skip high-risk tokens"
            description="Automatically discard signals with risk score > 70"
            checked={settings.skipHighRiskTokens}
            onChange={(checked) => handleUpdate('skipHighRiskTokens', checked)}
          />
          <ToggleRow
            name="Uniswap route comparison"
            description="Compare Uniswap vs OnchainOS DEX aggregator before executing"
            checked={settings.uniswapRouteComparison}
            onChange={(checked) => handleUpdate('uniswapRouteComparison', checked)}
          />
          <ToggleRow
            name="Zero-gas mode (X Layer only)"
            description="Force all executions to route through X Layer"
            checked={settings.zeroGasMode}
            onChange={(checked) => handleUpdate('zeroGasMode', checked)}
          />
          <ToggleRow
            name="Dry run mode"
            description="Simulate all trades without broadcasting to chain"
            checked={settings.dryRunMode}
            onChange={(checked) => handleUpdate('dryRunMode', checked)}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="secondary">Save Config</Button>
        <Button variant="ghost">Reset Defaults</Button>
      </div>
    </div>
  )
}

interface ToggleRowProps {
  name: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}

function ToggleRow({ name, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-line last:border-b-0">
      <div>
        <div className="text-sm text-ink font-light">{name}</div>
        <div className="text-[10px] text-muted mt-0.5">{description}</div>
      </div>
      <Toggle checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </div>
  )
}
