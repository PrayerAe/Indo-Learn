import { type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-linear-to-r from-primary to-primary/90 text-primary-foreground shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-linear-to-r from-destructive to-destructive/90 text-destructive-foreground shadow-md shadow-destructive/20',
        outline:
          'border-border/50 bg-background/50 text-foreground backdrop-blur-sm hover:bg-muted/50',
        success:
          'border-transparent bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20',
        warning:
          'border-transparent bg-linear-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/20',
        info:
          'border-transparent bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-md shadow-blue-500/20',
        glass:
          'border-white/20 bg-white/10 backdrop-blur-md text-foreground',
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
