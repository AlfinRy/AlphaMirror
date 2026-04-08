// Utility Functions

/**
 * Format a wallet address to shortened form
 * @example formatAddress('0x7f3a1234567890abcdef1234567890d842') => '0x7f3a...d842'
 */
export function formatAddress(address: string, chars = 4): string {
  if (!address || address.length < chars * 2 + 2) return address
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`
}

/**
 * Format a number as currency
 * @example formatCurrency(1234.56) => '$1,234.56'
 */
export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * Format a number with percentage sign
 * @example formatPercent(0.1234) => '12.34%'
 */
export function formatPercent(value: number, decimals = 2): string {
  return `${(value * 100).toFixed(decimals)}%`
}

/**
 * Format a number with thousand separators
 * @example formatNumber(1234567) => '1,234,567'
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}

/**
 * Get current time in HH:mm:ss format
 */
export function getCurrentTime(): string {
  const now = new Date()
  return now.toTimeString().slice(0, 8)
}

/**
 * Get current time in HH:mm format
 */
export function getCurrentTimeShort(): string {
  const now = new Date()
  return now.toTimeString().slice(0, 5)
}

/**
 * Convert a timestamp to a relative time string
 * @example getRelativeTime('09:14:02') => '2 min ago'
 */
export function getRelativeTime(timestamp: string): string {
  const [timestampHours, timestampMinutes, timestampSeconds] = timestamp.split(':').map(Number)
  const now = new Date()
  const then = new Date()
  then.setHours(timestampHours, timestampMinutes, timestampSeconds, 0)

  const diff = now.getTime() - then.getTime()
  const diffMinutes = Math.floor(diff / 60000)

  if (diffMinutes < 1) return 'just now'
  if (diffMinutes < 60) return `${diffMinutes} min ago`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours}h ago`

  return `${Math.floor(diffHours / 24)}d ago`
}

/**
 * Get the CSS color class for a risk level
 */
export function getRiskColorClass(risk: string): string {
  switch (risk) {
    case 'LOW':
      return 'text-green bg-green-pale'
    case 'MED':
      return 'text-yellow-600 bg-yellow-100'
    case 'HIGH':
      return 'text-accent bg-accent-pale'
    default:
      return 'text-muted bg-gray-100'
  }
}

/**
 * Get the CSS color class for a status
 */
export function getStatusColorClass(status: string): string {
  switch (status) {
    case 'EXECUTED':
      return 'bg-ink text-paper'
    case 'SKIPPED':
      return 'bg-gray-200 text-muted'
    case 'PENDING':
      return 'bg-yellow-100 text-yellow-700'
    default:
      return 'bg-gray-200 text-muted'
  }
}

/**
 * Truncate a transaction hash
 * @example truncateTxHash('0x8f2e1234567890abcdef12345678904a91') => '0x8f2e...4a91'
 */
export function truncateTxHash(hash: string, chars = 4): string {
  if (!hash || hash.length < chars * 2 + 2) return hash
  return `${hash.slice(0, chars + 2)}...${hash.slice(-chars)}`
}

/**
 * Calculate a delay for staggered animations
 */
export function getStaggerDelay(index: number, baseDelay = 50): number {
  return index * baseDelay
}

/**
 * Convert a flow step status to Tailwind classes
 */
export function getFlowStepClasses(status: 'done' | 'active' | 'pending'): string {
  switch (status) {
    case 'done':
      return 'bg-green-pale'
    case 'active':
      return 'bg-accent-pale'
    default:
      return 'bg-paper'
  }
}

/**
 * Convert a flow step number color based on status
 */
export function getFlowNumColor(status: 'done' | 'active' | 'pending'): string {
  switch (status) {
    case 'done':
      return 'text-green opacity-40'
    case 'active':
      return 'text-accent opacity-50'
    default:
      return 'text-line-strong'
  }
}

/**
 * Convert a log entry type to a color class
 */
export function getLogColorClass(type: string): string {
  switch (type) {
    case 'ok':
      return 'text-green-400'
    case 'skip':
      return 'text-yellow-400'
    case 'tx':
      return 'text-cyan-400'
    default:
      return 'text-paper opacity-55'
  }
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
