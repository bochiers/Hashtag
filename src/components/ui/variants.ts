import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'rounded-lg font-medium transition-colors duration-150',
    'cursor-pointer select-none',
    'active:scale-[0.98] transition-transform',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--color-accent)] text-white hover:brightness-95 shadow-xs shadow-[var(--color-accent)]/20',
        secondary:
          'bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-canvas)]',
        subtle:
          'bg-[var(--color-accent)]/10 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/15',
        ghost:
          'bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-border)]/45',
      },
      size: {
        sm: 'h-9 px-3.5 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        neutral:
          'bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-border)]',
        accent:
          'bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20',
        solid: 'bg-[var(--color-ink)] text-[var(--color-surface)]',
        success: 'bg-emerald-700/10 text-emerald-900 border border-emerald-700/20',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)
