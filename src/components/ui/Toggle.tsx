import { forwardRef, type InputHTMLAttributes } from 'react'

export const Toggle = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => {
    return (
      <label className="relative inline-flex flex-shrink-0 w-9 h-5">
        <input
          type="checkbox"
          className="sr-only"
          ref={ref}
          {...props}
        />
        <span className="toggle-track absolute inset-0 bg-line rounded-full cursor-pointer transition-colors border border-line-strong before:content-[''] before:absolute before:w-3.5 before:h-3.5 before:bg-paper before:rounded-full before:top-0.5 before:left-0.5 before:transition-transform before:shadow-sm checked:bg-ink checked:border-ink checked:before:translate-x-4" />
      </label>
    )
  }
)

Toggle.displayName = 'Toggle'
