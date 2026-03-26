import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            'flex h-12 w-full rounded-xl border-2 border-red-100/50 dark:border-red-900/30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-4 py-3 text-sm font-medium',
            'ring-offset-background transition-all duration-300 ease-out',
            'file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-red-600',
            'placeholder:text-muted-foreground/60',
            'hover:border-red-200 dark:hover:border-red-800/50 hover:bg-white dark:hover:bg-gray-900',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/20 focus-visible:ring-offset-0 focus-visible:border-red-400 dark:focus-visible:border-red-600 focus-visible:bg-white dark:focus-visible:bg-gray-900',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500/50 focus-visible:ring-red-500/20 focus-visible:border-red-500',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
