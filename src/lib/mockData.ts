// Mock Data for Dashboard Development
// This will be replaced with OnchainOS skill calls in production

import type { Metric, Signal, Wallet, LogEntry, Route, RiskItem, ExecutionFlowStep, TickerItem } from './types'

// Metrics
export const mockMetrics: Metric[] = [
  { label: 'Signals Today', value: 14, sub: '↑ 3 from yesterday', index: '01' },
  { label: 'Trades Executed', value: 9, sub: '5 skipped (risk)', trend: 'up', index: '02' },
  { label: 'Portfolio PnL', value: '+12.4%', sub: 'Since skill start', trend: 'up', index: '03' },
  { label: 'Wallets Tracked', value: 20, sub: 'Top PnL · 7d', index: '04' },
]

// Signals
export const mockSignals: Signal[] = [
  {
    id: '1',
    timestamp: '09:14',
    token: 'PENDLE',
    pair: 'PENDLE / USDC',
    wallet: '0x7f3a...d842',
    walletPnL: '+$284K',
    size: 50,
    risk: 'LOW',
    status: 'EXECUTED',
  },
  {
    id: '2',
    timestamp: '08:52',
    token: 'GMX',
    pair: 'GMX / WETH / USDC',
    wallet: '0xc19b...2f01',
    walletPnL: '+$196K',
    size: 75,
    risk: 'LOW',
    status: 'EXECUTED',
  },
  {
    id: '3',
    timestamp: '08:44',
    token: 'MYSTERY',
    pair: 'MYSTERY / WETH',
    wallet: '0x4ae2...cc9f',
    walletPnL: '+$148K',
    size: 30,
    risk: 'HIGH',
    status: 'SKIPPED',
  },
  {
    id: '4',
    timestamp: '08:31',
    token: 'ARB',
    pair: 'ARB / USDC',
    wallet: '0x7f3a...d842',
    walletPnL: '+$284K',
    size: 40,
    risk: 'MED',
    status: 'EXECUTED',
  },
  {
    id: '5',
    timestamp: '08:12',
    token: '0xPUMP',
    pair: '0xPUMP / USDC',
    wallet: '0x9d11...880a',
    walletPnL: '+$112K',
    size: 25,
    risk: 'HIGH',
    status: 'SKIPPED',
  },
  {
    id: '6',
    timestamp: '07:58',
    token: 'OP',
    pair: 'OP / USDC',
    wallet: '0xc19b...2f01',
    walletPnL: '+$196K',
    size: 60,
    risk: 'LOW',
    status: 'EXECUTED',
  },
]

// Wallets
export const mockWallets: Wallet[] = [
  { rank: 1, address: '0x7f3a...d842', pnl: 284400, winRate: 78, trades: 144, following: true },
  { rank: 2, address: '0xc19b...2f01', pnl: 196200, winRate: 71, trades: 89, following: true },
  { rank: 3, address: '0x4ae2...cc9f', pnl: 148600, winRate: 68, trades: 203, following: true },
  { rank: 4, address: '0x9d11...880a', pnl: 112000, winRate: 65, trades: 67, following: false },
  { rank: 5, address: '0xe7f5...341c', pnl: 98800, winRate: 62, trades: 91, following: false },
  { rank: 6, address: '0x2bc3...f77d', pnl: 87100, winRate: 60, trades: 56, following: false },
]

// Log Entries
export const mockLogs: LogEntry[] = [
  { timestamp: '09:14:02', type: 'info', message: 'Fetching leaderboard via okx-dex-signal...' },
  { timestamp: '09:14:03', type: 'ok', message: '✓ 20 wallets loaded (7d PnL sorted)' },
  { timestamp: '09:14:04', type: 'info', message: 'Scanning for new positions vs T-5min snapshot...' },
  { timestamp: '09:14:06', type: 'ok', message: '✓ Signal: 0x7f3a bought PENDLE (+$12,400)' },
  { timestamp: '09:14:06', type: 'info', message: 'Running okx-security on PENDLE contract...' },
  { timestamp: '09:14:07', type: 'ok', message: '✓ Risk: LOW · no honeypot · liquidity $4.2M' },
  { timestamp: '09:14:07', type: 'info', message: 'Requesting uniswap_quote USDC → PENDLE...' },
  { timestamp: '09:14:08', type: 'ok', message: '✓ Best route: USDC → WETH → PENDLE (0.28% slippage)' },
  { timestamp: '09:14:09', type: 'info', message: 'Simulating tx via okx-onchain-gateway...' },
  { timestamp: '09:14:11', type: 'tx', message: '✓ TX broadcast: 0x8f2e...4a91 · 0 gas (X Layer)' },
  { timestamp: '09:14:11', type: 'skip', message: '⚠ Signal: MYSTERY token · risk HIGH · skipping' },
  { timestamp: '09:14:12', type: 'info', message: 'Next scan in 30s...' },
]

// Routes
export const mockRoutes: Route[] = [
  {
    id: '1',
    timestamp: '09:14:09',
    token: 'PENDLE',
    txHash: '0x8f2e...4a91',
    path: [
      { token: 'USDC' },
      { token: 'WETH', fee: '0.3% fee' },
      { token: 'PENDLE', fee: '0.3% fee' },
    ],
    stats: {
      amountIn: '50 USDC',
      amountOut: '18.42 PENDLE',
      slippage: '0.28%',
      gasFee: '0 GWEI',
      source: 'Uniswap V3',
    },
  },
  {
    id: '2',
    timestamp: '08:52:33',
    token: 'GMX',
    txHash: '0x3c1a...b204',
    path: [
      { token: 'USDC' },
      { token: 'WETH', fee: '0.05% fee' },
      { token: 'GMX', fee: '1% fee' },
    ],
    stats: {
      amountIn: '75 USDC',
      amountOut: '1.84 GMX',
      slippage: '0.41%',
      gasFee: '0 GWEI',
      source: 'Uniswap V3',
    },
  },
  {
    id: '3',
    timestamp: '08:31:07',
    token: 'ARB',
    txHash: '0x71bd...9e40',
    path: [
      { token: 'USDC' },
      { token: 'ARB', fee: '0.3% fee' },
    ],
    stats: {
      amountIn: '40 USDC',
      amountOut: '27.1 ARB',
      slippage: '0.19%',
      gasFee: '0 GWEI',
      source: 'Uniswap V3',
    },
  },
]

// Risk Profile
export const mockRiskProfile: RiskItem[] = [
  { label: 'Rug/Honeypot scan', value: '0 flagged', percentage: 100, level: 'safe' },
  { label: 'Budget utilization', value: '64% of 500 USDC', percentage: 64, level: 'safe' },
  { label: 'Avg slippage', value: '0.31%', percentage: 31, level: 'safe' },
  { label: 'Low liquidity skips', value: '2 today', percentage: 22, level: 'warn' },
  { label: 'Stale signal discards', value: '1 today', percentage: 10, level: 'safe' },
  { label: 'Max single position', value: '18% of budget', percentage: 18, level: 'warn' },
]

// Execution Flow Steps
export const mockExecutionFlow: ExecutionFlowStep[] = [
  { num: '01', name: 'okx-dex-signal', description: 'Fetch top 20 wallets by 7d PnL', status: 'done' },
  { num: '02', name: 'okx-dex-token', description: 'Detect new positions vs snapshot', status: 'done' },
  { num: '03', name: 'okx-security', description: 'Risk scan before any trade', status: 'done' },
  { num: '04', name: 'uniswap_route', description: 'Quote + optimal multi-hop path', status: 'active' },
  { num: '05', name: 'okx-gateway', description: 'Simulate → broadcast → track', status: 'pending' },
]

// Ticker Items
export const mockTickerItems: TickerItem[] = [
  { symbol: 'WETH/USDC', change: '+2.4%', changeType: 'up' },
  { symbol: 'ARB/USDC', change: '−0.8%', changeType: 'down' },
  { symbol: 'OKB/USDC', change: '+5.1%', changeType: 'up' },
  { symbol: 'OP/USDC', change: '+1.2%', changeType: 'up' },
  { symbol: 'GMX/USDC', change: '−1.4%', changeType: 'down' },
  { symbol: 'PENDLE/USDC', change: '+8.7%', changeType: 'up' },
  { symbol: 'X Layer', change: 'Block #4,120,441', changeType: 'neutral' },
  { symbol: 'Gas', change: '0 GWEI (X Layer)', changeType: 'neutral' },
  { symbol: 'Uniswap', change: 'pools scanned: 14', changeType: 'neutral' },
]

// Default Settings
export const mockDefaultSettings = {
  budgetUsdc: 500,
  minTraderRank: 20,
  maxSlippage: 1.0,
  scanInterval: 30,
  signalTtl: 180,
  minPoolLiquidity: 50000,
  preExecutionSecurityScan: true,
  skipHighRiskTokens: true,
  uniswapRouteComparison: true,
  zeroGasMode: true,
  dryRunMode: false,
}

// Simulated async data fetchers (replace with OnchainOS skill calls)
export const fetchMetrics = async (): Promise<Metric[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockMetrics
}

export const fetchSignals = async (): Promise<Signal[]> => {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return mockSignals
}

export const fetchWallets = async (): Promise<Wallet[]> => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return mockWallets
}

export const fetchLogs = async (): Promise<LogEntry[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockLogs
}

export const fetchRoutes = async (): Promise<Route[]> => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return mockRoutes
}

export const fetchRiskProfile = async (): Promise<RiskItem[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockRiskProfile
}

export const fetchExecutionFlow = async (): Promise<ExecutionFlowStep[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return mockExecutionFlow
}

export const fetchTickerItems = async (): Promise<TickerItem[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return mockTickerItems
}
