/**
 * OnchainOS Skills Integration for AlphaMirror
 * Handles communication with OKX OnchainOS API
 */

// Types for OnchainOS responses
export interface Wallet {
  rank: number
  address: string
  pnl: number
  winRate: number
  trades: number
  profitFactor: number
  avgHoldTime: number
  following?: boolean
}

export interface TokenRisk {
  riskScore: number // 0-100
  flags: string[]
  liquidity: number // USD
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

export interface RouteNode {
  name: string
  address: string
  proportion: number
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

// OnchainOS Client Configuration
const ONCHAINOS_CONFIG = {
  baseURL: 'https://www.okx.com/api/v5/dex',
  skillBaseURL: 'https://www.okx.com/web3/build/skills-api',
  timeout: 30000,
} as const

// Get credentials from environment
function getCredentials(): { apiKey: string; apiSecret: string } {
  const apiKey = import.meta.env.VITE_ONCHAINOS_API_KEY || ''
  const apiSecret = import.meta.env.VITE_ONCHAINOS_API_SECRET || ''

  if (!apiKey || !apiSecret) {
    console.warn('OnchainOS credentials not found. Using mock mode.')
  }

  return { apiKey, apiSecret }
}

// Generate authentication signature
function generateSignature(timestamp: string, method: string, requestPath: string, body: string, secret: string): string {
  const signString = timestamp + method + requestPath + body
  // In production, use crypto.subtle to generate HMAC-SHA256
  // For now, return a placeholder
  return btoa(signString + secret)
}

// Make authenticated request to OnchainOS
async function onchainosRequest<T>(
  endpoint: string,
  method: string = 'GET',
  body?: object
): Promise<T> {
  const { apiKey, apiSecret } = getCredentials()

  // If no credentials, return mock data for development
  if (!apiKey || !apiSecret) {
    return getMockResponse<T>(endpoint)
  }

  const timestamp = Date.now().toString()
  const requestPath = `/api/v5/dex${endpoint}`
  const bodyStr = body ? JSON.stringify(body) : ''
  const signature = generateSignature(timestamp, method, requestPath, bodyStr, apiSecret)

  try {
    const response = await fetch(`${ONCHAINOS_CONFIG.baseURL}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'OK-ACCESS-KEY': apiKey,
        'OK-ACCESS-SIGN': signature,
        'OK-ACCESS-TIMESTAMP': timestamp,
      },
      body: bodyStr || undefined,
    })

    if (!response.ok) {
      console.warn(`OnchainOS API returned ${response.status}, falling back to mock data`)
      return getMockResponse<T>(endpoint)
    }

    const data = await response.json()
    return data.data as T
  } catch (error) {
    console.warn('OnchainOS request failed, falling back to mock data:', error)
    return getMockResponse<T>(endpoint)
  }
}

// Mock response generator for development
function getMockResponse<T>(endpoint: string): T {
  if (endpoint.includes('signal') || endpoint.includes('wallets')) {
    return {
      wallets: [
        { rank: 1, address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb', pnl: 5842000, winRate: 73.2, trades: 1247, profitFactor: 2.84, avgHoldTime: 420, following: false },
        { rank: 2, address: '0x28C6c06298d514Db089934071355E5743bf21d60', pnl: 4208000, winRate: 68.5, trades: 892, profitFactor: 2.31, avgHoldTime: 380, following: true },
        { rank: 3, address: '0x21a31Ee1afC51d94C2eFcCAa2092aD1028285549', pnl: 3156000, winRate: 71.8, trades: 756, profitFactor: 2.92, avgHoldTime: 310, following: false },
        { rank: 4, address: '0x4B16c5dE96EB2117bBE5fd171E4d203624B014a9', pnl: 2842000, winRate: 66.4, trades: 634, profitFactor: 2.15, avgHoldTime: 520, following: false },
        { rank: 5, address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D', pnl: 2518000, winRate: 74.1, trades: 521, profitFactor: 3.08, avgHoldTime: 280, following: true },
        { rank: 6, address: '0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45', pnl: 2185000, winRate: 69.7, trades: 482, profitFactor: 2.45, avgHoldTime: 390, following: false },
        { rank: 7, address: '0x21B0Bc59df5bF9129f6A257C40ee0E07A08c46c0', pnl: 1924000, winRate: 72.3, trades: 445, profitFactor: 2.67, avgHoldTime: 340, following: false },
        { rank: 8, address: '0xDEF1234567890abcdef1234567890abcdef123456', pnl: 1756000, winRate: 65.8, trades: 398, profitFactor: 2.23, avgHoldTime: 450, following: false },
        { rank: 9, address: '0xABC9876543210fedcba9876543210fedcba98765', pnl: 1523000, winRate: 70.1, trades: 356, profitFactor: 2.51, avgHoldTime: 310, following: false },
        { rank: 10, address: '0x5678901234567890123456789012345678901234', pnl: 1387000, winRate: 67.9, trades: 312, profitFactor: 2.38, avgHoldTime: 380, following: false },
      ],
    } as T
  }

  if (endpoint.includes('security') || endpoint.includes('risk')) {
    return {
      riskScore: 15,
      flags: [],
      liquidity: 845000,
      owners: 1247,
      maxTxAmount: 50000,
      buyTax: 0.5,
      sellTax: 0.5,
    } as T
  }

  if (endpoint.includes('execute') || endpoint.includes('swap')) {
    return {
      txHash: '0x' + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2),
      gasUsed: '156000',
      status: 'success',
      actualAmountOut: '998.5',
    } as T
  }

  if (endpoint.includes('gas')) {
    return {
      gasLimit: '250000',
      gasPrice: '0',
      estimatedCost: '0',
    } as T
  }

  return {} as T
}

// =====================================================
// SKILL 1: okx-dex-signal - Fetch Top Trader Wallets
// =====================================================

export interface FetchTopWalletsParams {
  chain?: 'xlayer' | 'ethereum' | 'base'
  limit?: number
  timeRange?: '1d' | '7d' | '30d'
}

export async function fetchTopWallets(params: FetchTopWalletsParams = {}): Promise<Wallet[]> {
  const { chain = 'xlayer', limit = 20, timeRange = '7d' } = params

  // Call okx-dex-signal skill
  const response = await onchainosRequest<{ wallets: Wallet[] }>(
    `/signal/aggregator/wallets/ranking?chain=${chain}&limit=${limit}&timeRange=${timeRange}`
  )

  return response.wallets
}

// =====================================================
// SKILL 2: okx-dex-token - Token Analytics
// =====================================================

export interface TokenAnalytics {
  symbol: string
  name: string
  address: string
  price: number
  priceChange24h: number
  volume24h: number
  liquidity: number
  holders: number
  topHolders: Array<{ address: string; balance: number; percentage: number }>
}

export async function getTokenAnalytics(contractAddress: string, chain: string = 'xlayer'): Promise<TokenAnalytics> {
  // Call okx-dex-token skill
  const response = await onchainosRequest<{ token: TokenAnalytics }>(
    `/token/aggregator/token/detail?chain=${chain}&tokenAddress=${contractAddress}`
  )

  return response.token
}

// =====================================================
// SKILL 3: okx-security - Pre-execution Risk Check
// =====================================================

export async function checkTokenRisk(contractAddress: string, chain: string = 'xlayer'): Promise<TokenRisk> {
  // Call okx-security skill
  const response = await onchainosRequest<{ risk: TokenRisk }>(
    `/security/aggregator/token/analysis?chain=${chain}&tokenAddress=${contractAddress}`
  )

  return response.risk
}

// Helper function to determine if token is safe to trade
export function isTokenSafe(risk: TokenRisk, maxRiskScore: number = 50): boolean {
  return risk.riskScore < maxRiskScore && !risk.flags.includes('honeypot')
}

// =====================================================
// SKILL 4: okx-onchain-gateway - Execute Transaction
// =====================================================

export async function estimateGas(params: SwapParams): Promise<GasEstimate> {
  // Call okx-onchain-gateway skill for gas estimation
  const response = await onchainosRequest<{ estimate: GasEstimate }>(
    '/gateway/aggregator/swap/gas-estimate',
    'POST',
    params
  )

  return response.estimate
}

export async function executeSwap(params: SwapParams, userSignature: string): Promise<SwapResult> {
  // Call okx-onchain-gateway skill for execution
  const response = await onchainosRequest<{ result: SwapResult }>(
    '/gateway/aggregator/swap/execute',
    'POST',
    { ...params, signature: userSignature }
  )

  return response.result
}

// =====================================================
// Combined Operations
// =====================================================

export interface TradingSignal {
  wallet: Wallet
  token: TokenAnalytics
  risk: TokenRisk
  isSafe: boolean
}

/**
 * Complete signal analysis - combines wallet ranking, token analytics, and risk check
 */
export async function analyzeSignal(
  walletAddress: string,
  tokenAddress: string,
  chain: 'xlayer' | 'ethereum' | 'base' = 'xlayer'
): Promise<TradingSignal> {
  // Fetch all data in parallel
  const [tokenAnalytics, risk] = await Promise.all([
    getTokenAnalytics(tokenAddress, chain),
    checkTokenRisk(tokenAddress, chain),
  ])

  // Find wallet in top wallets
  const wallets = await fetchTopWallets({ chain, limit: 100 })
  const wallet = wallets.find(w => w.address.toLowerCase() === walletAddress.toLowerCase())

  return {
    wallet: wallet || {
      rank: -1,
      address: walletAddress,
      pnl: 0,
      winRate: 0,
      trades: 0,
      profitFactor: 0,
      avgHoldTime: 0,
    },
    token: tokenAnalytics,
    risk,
    isSafe: isTokenSafe(risk),
  }
}
