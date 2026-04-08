import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'buy' | 'risk-low' | 'risk-med' | 'risk-high' | 'exec' | 'skip' | 'default'
  className?: string
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const baseClasses = 'inline-block font-mono text-[9px] tracking-wider px-2 py-0.5 rounded-sm'
  const variantClasses = {
    buy: 'bg-green-pale text-green',
    'risk-low': 'bg-green-pale text-green',
    'risk-med': 'bg-yellow-100 text-yellow-700',
    'risk-high': 'bg-accent-pale text-accent',
    exec: 'bg-ink text-paper',
    skip: 'bg-gray-200 text-muted',
    default: 'bg-gray-100 text-ink',
  }

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  )
}
