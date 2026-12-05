import { useId, type InputHTMLAttributes } from 'react'
import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'

type InputSize = 'sm' | 'md' | 'lg'

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Texto que explica qué hay que escribir. Siempre visible. */
  label: string
  /** Ayuda opcional debajo del campo. */
  hint?: string
  /** Mensaje de error. Si lo hay, el campo se marca como erróneo. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda. */
  icon?: TablerIcon
  /** Tamaño del campo. Por defecto, `md`. */
  size?: InputSize
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'h-8 text-sm',
  md: 'h-10 text-sm',
  lg: 'h-12 text-base',
}

export function Input({
  label,
  hint,
  error,
  icon: Icon,
  size = 'md',
  id,
  required,
  disabled,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') ||
    undefined

  return (
    <div className={['flex flex-col gap-1.5', className].join(' ')}>
      <label htmlFor={inputId} className="text-sm font-medium text-gray-900">
        {label}
        {required && (
          <span className="ml-0.5 text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            stroke={1.75}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-500"
          />
        )}
        <input
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={[
            'w-full rounded-full border bg-white px-4 text-gray-900 placeholder:text-gray-500',
            'focus:outline-2 focus:outline-offset-0',
            'disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500',
            error
              ? 'border-red-600 focus:outline-red-600'
              : 'border-gray-300 focus:border-teal-700 focus:outline-teal-700',
            Icon ? 'pl-11' : '',
            sizeClasses[size],
          ].join(' ')}
          {...props}
        />
      </div>

      {error && (
        <p id={errorId} className="flex items-center gap-1 text-sm text-red-700">
          <IconAlertCircle size={16} stroke={1.75} aria-hidden="true" />
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="text-sm text-gray-600">
          {hint}
        </p>
      )}
    </div>
  )
}
