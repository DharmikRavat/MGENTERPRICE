import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E52B24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-[#E52B24] text-white hover:bg-[#ff3b33] shadow-[0_0_24px_rgba(229,43,36,0.35)] hover:shadow-[0_0_32px_rgba(229,43,36,0.55)]',
        secondary:
          'bg-white/10 text-white border border-white/15 hover:bg-white/15 hover:border-white/30 backdrop-blur-md',
        outline:
          'border border-white/20 text-white hover:border-[#E52B24] hover:text-white bg-transparent',
        ghost: 'text-[#A7ADB5] hover:text-white hover:bg-white/5',
        orange:
          'bg-[#FF6B21] text-white hover:bg-[#ff7f3d] shadow-[0_0_24px_rgba(255,107,33,0.35)]',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-sm font-semibold tracking-wide',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
