import { type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-gradient-to-r from-red-600 to-red-500 text-white shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/30',
        secondary:
          'border-transparent bg-red-50 text-red-700 hover:bg-red-100',
        destructive:
          'border-transparent bg-gradient-to-r from-red-700 to-red-600 text-white shadow-md shadow-red-700/20',
        outline:
          'border-red-200/50 bg-white/80 text-red-700 backdrop-blur-sm hover:bg-red-50',
        success:
          'border-transparent bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md shadow-emerald-500/20',
        warning:
          'border-transparent bg-gradient-to-r from-amber-500 to-amber-400 text-white shadow-md shadow-amber-500/20',
        info:
          'border-transparent bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/20',
        glass:
          'border-white/20 bg-white/10 backdrop-blur-md text-foreground',
        gold:
          'border-transparent bg-gradient-to-r from-amber-500 to-amber-400 text-white shadow-md shadow-amber-500/20',
        indonesia:
          'border-red-200/50 bg-gradient-to-r from-red-50 to-white text-red-700 shadow-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
