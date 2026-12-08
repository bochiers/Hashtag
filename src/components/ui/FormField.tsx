import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  useId,
} from 'react'
import { CaretDown } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'

interface FieldBaseProps {
  label: string
  hint?: string
  error?: string
  required?: boolean
  id?: string
  containerClassName?: string
}

const baseControlClasses = [
  'w-full rounded-xl border bg-[var(--color-surface)] text-[var(--color-ink)]',
  'text-sm leading-normal transition-colors duration-150',
  'placeholder:text-[var(--color-placeholder)]',
  'focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--color-accent)]',
  'disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-[var(--color-surface-alt)]',
].join(' ')

const normalBorderClasses =
  'border-[var(--color-border-strong)] hover:border-[var(--color-muted)] focus-visible:border-[var(--color-accent)]'

const errorBorderClasses =
  'border-[var(--color-danger)] focus-visible:border-[var(--color-danger)] focus-visible:outline-[var(--color-danger)]'

interface FieldShellProps extends FieldBaseProps {
  controlId: string
  children: ReactNode
}

function FieldShell({
  label,
  hint,
  error,
  required,
  controlId,
  containerClassName,
  children,
}: FieldShellProps) {
  const hintId = hint ? `${controlId}-hint` : undefined
  const errorId = error ? `${controlId}-error` : undefined

  return (
    <div className={cn('flex flex-col gap-2', containerClassName)}>
      <label
        htmlFor={controlId}
        className="text-sm font-medium text-[var(--color-ink)] flex items-center gap-1"
      >
        <span>{label}</span>
        {required ? (
          <span aria-hidden="true" className="text-[var(--color-danger)]">
            *
          </span>
        ) : null}
      </label>

      {children}

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-[var(--color-danger)]">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--color-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>,
    FieldBaseProps {}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, hint, error, required, id, containerClassName, className, ...props }, ref) => {
    const generatedId = useId()
    const controlId = id ?? generatedId
    const describedBy = error
      ? `${controlId}-error`
      : hint
        ? `${controlId}-hint`
        : undefined

    return (
      <FieldShell
        label={label}
        hint={hint}
        error={error}
        required={required}
        controlId={controlId}
        containerClassName={containerClassName}
      >
        <input
          ref={ref}
          id={controlId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            baseControlClasses,
            'h-11 px-3.5',
            error ? errorBorderClasses : normalBorderClasses,
            className,
          )}
          {...props}
        />
      </FieldShell>
    )
  },
)

InputField.displayName = 'InputField'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'>,
    FieldBaseProps {
  options?: SelectOption[]
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  (
    { label, hint, error, required, id, containerClassName, className, options, children, ...props },
    ref,
  ) => {
    const generatedId = useId()
    const controlId = id ?? generatedId
    const describedBy = error
      ? `${controlId}-error`
      : hint
        ? `${controlId}-hint`
        : undefined

    return (
      <FieldShell
        label={label}
        hint={hint}
        error={error}
        required={required}
        controlId={controlId}
        containerClassName={containerClassName}
      >
        <div className="relative">
          <select
            ref={ref}
            id={controlId}
            required={required}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={describedBy}
            className={cn(
              baseControlClasses,
              'h-11 pl-3.5 pr-10 appearance-none cursor-pointer',
              error ? errorBorderClasses : normalBorderClasses,
              className,
            )}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
          <CaretDown
            size={16}
            weight="bold"
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
          />
        </div>
      </FieldShell>
    )
  },
)

SelectField.displayName = 'SelectField'

export interface TextareaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>,
    FieldBaseProps {}

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  ({ label, hint, error, required, id, containerClassName, className, rows = 3, ...props }, ref) => {
    const generatedId = useId()
    const controlId = id ?? generatedId
    const describedBy = error
      ? `${controlId}-error`
      : hint
        ? `${controlId}-hint`
        : undefined

    return (
      <FieldShell
        label={label}
        hint={hint}
        error={error}
        required={required}
        controlId={controlId}
        containerClassName={containerClassName}
      >
        <textarea
          ref={ref}
          id={controlId}
          rows={rows}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            baseControlClasses,
            'p-3.5 resize-y min-h-[96px]',
            error ? errorBorderClasses : normalBorderClasses,
            className,
          )}
          {...props}
        />
      </FieldShell>
    )
  },
)

TextareaField.displayName = 'TextareaField'
