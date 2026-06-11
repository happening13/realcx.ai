import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default:  'border-[rgba(201,168,108,0.3)] bg-[rgba(201,168,108,0.08)] text-[#9A6F30] tracking-[0.12em] uppercase',
        outline:  'border-[rgba(26,39,68,0.12)] text-[#7A8AA6] tracking-[0.10em] uppercase',
        navy:     'border-transparent bg-[#1A2744] text-white tracking-[0.10em] uppercase',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
