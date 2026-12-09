import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'rounded-xl font-medium',
    'transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-[var(--ease-out)]',
    'cursor-pointer select-none',
    'active:scale-[0.97] motion-reduce:active:scale-100',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] shadow-[var(--shadow-calm)]',
        secondary:
          'bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-alt)]',
        subtle:
          'bg-[var(--color-accent-soft)] text-[var(--color-accent)] hover:brightness-95',
        ghost:
          'bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)]',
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
          'bg-[var(--color-surface-alt)] text-[var(--color-ink)] border border-[var(--color-border)]',
        accent:
          'bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-accent)]/20',
        solid: 'bg-[var(--color-ink)] text-[var(--color-surface)]',
        success:
          'bg-[var(--color-accent-soft)] text-[var(--color-success)] border border-[var(--color-success)]/25',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)
