// Dashboard Types

export interface Signal {
  id: string
  timestamp: string
  token: string
  pair: string
  wallet: string
  walletPnL: string
  size: number
  risk: 'LOW' | 'MED' | 'HIGH'
  status: 'EXECUTED' | 'SKIPPED' | 'PENDING'
}

export interface Wallet {
  rank: number
  address: string
  pnl: number
  winRate: number
  trades: number
  profitFactor?: number
  avgHoldTime?: number
  following?: boolean
}

export interface Metric {
  label: string
  value: string | number
  sub?: string
  trend?: 'up' | 'down' | 'neutral'
  index?: string
}

export interface LogEntry {
  timestamp: string
  type: 'info' | 'ok' | 'skip' | 'tx'
  message: string
}

export interface Route {
  id: string
  timestamp: string
  token: string
  txHash: string
  path: RouteNode[]
  stats: RouteStats
}

export interface RouteNode {
  token: string
  address?: string
  proportion?: number
  fee?: string
}

export interface RouteStats {
  amountIn: string
  amountOut: string
  slippage: string
  gasFee: string
  source: string
}

export interface Settings {
  budgetUsdc: number
  minTraderRank: number
  maxSlippage: number
  scanInterval: number
  signalTtl: number
  minPoolLiquidity: number
  preExecutionSecurityScan: boolean
  skipHighRiskTokens: boolean
  uniswapRouteComparison: boolean
  zeroGasMode: boolean
  dryRunMode: boolean
}

export interface RiskItem {
  label: string
  value: string
  percentage: number
  level: 'safe' | 'warn' | 'danger'
}

export interface ExecutionFlowStep {
  num: string
  name: string
  description: string
  status: 'done' | 'active' | 'pending'
}

export interface TickerItem {
  symbol: string
  change: string
  changeType: 'up' | 'down' | 'neutral'
}

// OnchainOS Types
export interface TokenRisk {
  riskScore: number
  flags: string[]
  liquidity: number
  owners: number
  maxTxAmount: number
  buyTax: number
  sellTax: number
}

export interface SwapParams {
  tokenIn: string
  tokenOut: string
  amount: string
  slippage: number
  route: RouteNode[]
}

export interface SwapResult {
  txHash: string
  gasUsed: string
  status: 'success' | 'failed'
  actualAmountOut: string
}

export interface GasEstimate {
  gasLimit: string
  gasPrice: string
  estimatedCost: string
}
