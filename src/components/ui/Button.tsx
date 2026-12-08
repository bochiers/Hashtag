import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { type VariantProps } from 'class-variance-authority'
import { CircleNotch } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'
import { buttonVariants } from './variants'

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading = false, disabled, children, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading ? (
          <CircleNotch
            size={16}
            weight="bold"
            aria-hidden="true"
            className="animate-spin motion-reduce:animate-none shrink-0"
          />
        ) : null}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
