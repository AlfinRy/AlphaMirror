interface SkeletonProps {
  className?: string
  variant?: 'text' | 'rect' | 'circle'
}

export function Skeleton({ className = '', variant = 'rect' }: SkeletonProps) {
  const baseClasses = 'bg-line animate-pulse'
  const variantClasses = {
    text: 'h-4 w-24 rounded-sm',
    rect: 'h-16 w-full rounded-sm',
    circle: 'h-10 w-10 rounded-full',
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`} />
  )
}
