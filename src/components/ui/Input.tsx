import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <div className="field-group">
        {label && (
          <label className="block font-mono text-[9px] tracking-widest text-muted uppercase mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full px-3 py-2.5 border border-line-strong rounded-sm bg-paper text-ink font-mono text-xs outline-none transition-colors focus:border-ink ${className}`}
          {...props}
        />
      </div>
    )
  }
)

Input.displayName = 'Input'
