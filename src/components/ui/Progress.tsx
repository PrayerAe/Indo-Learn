import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  showLabel?: boolean
  variant?: 'default' | 'gradient' | 'success' | 'warning' | 'indonesia'
  size?: 'sm' | 'default' | 'lg'
}

const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, showLabel = false, variant = 'default', size = 'default', ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    const sizeClasses = {
      sm: 'h-1.5',
      default: 'h-2.5',
      lg: 'h-4',
    }

    const barVariants = {
      default: 'bg-primary',
      gradient: 'bg-linear-to-r from-red-600 via-red-500 to-red-400',
      success: 'bg-linear-to-r from-emerald-600 to-emerald-500',
      warning: 'bg-linear-to-r from-amber-500 to-amber-400',
      indonesia: 'bg-linear-to-r from-red-600 to-red-500',
    }

    return (
      <div className="w-full">
        <div
          ref={ref}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value}
          className={cn(
            'relative w-full overflow-hidden rounded-full bg-red-100/50 dark:bg-red-900/20',
            sizeClasses[size],
            className
          )}
          {...props}
        >
          {/* Background shimmer effect */}
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

          {/* Progress bar */}
          <div
            className={cn(
              'h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden',
              barVariants[variant]
            )}
            style={{ width: `${percentage}%` }}
          >
            {/* Shine effect on the bar */}
            <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/25 to-white/0" />
          </div>
        </div>
        {showLabel && (
          <p className="mt-1.5 text-right text-xs font-medium text-muted-foreground">
            {Math.round(percentage)}%
          </p>
        )}
      </div>
    )
  }
)
Progress.displayName = 'Progress'

export { Progress }
