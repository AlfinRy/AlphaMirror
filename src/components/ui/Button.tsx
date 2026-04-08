import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = 'font-mono text-xs tracking-wider rounded-sm cursor-pointer transition-opacity'
  const variantClasses = {
    primary: 'bg-ink text-paper hover:opacity-80',
    secondary: 'bg-green text-paper hover:opacity-80',
    ghost: 'bg-transparent text-ink border border-line-strong hover:bg-ink/5',
  }
  const sizeClasses = {
    sm: 'px-2.5 py-1',
    md: 'px-4.5 py-2',
    lg: 'px-6 py-2.5',
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
