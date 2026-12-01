import type { ButtonHTMLAttributes } from 'react'
import { IconLoader2, type TablerIcon } from '@tabler/icons-react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Estilo del botón. Por defecto, `primary`. */
  variant?: ButtonVariant
  /** Tamaño del botón. Por defecto, `md`. */
  size?: ButtonSize
  /** Icono de Tabler opcional, por ejemplo `IconPlus`. */
  icon?: TablerIcon
  /** Dónde va el icono: antes (`start`) o después (`end`) del texto. */
  iconPosition?: 'start' | 'end'
  /** Muestra un indicador de carga y bloquea el botón. */
  loading?: boolean
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

// Colores provisionales de la paleta de Tailwind. Todavía no son tokens de gema DS.
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-900 focus-visible:outline-teal-700',
  secondary:
    'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 active:bg-gray-100 focus-visible:outline-teal-700',
  ghost:
    'bg-transparent text-teal-800 hover:bg-teal-50 active:bg-teal-100 focus-visible:outline-teal-700',
  danger:
    'bg-red-700 text-white hover:bg-red-800 active:bg-red-900 focus-visible:outline-red-700',
}

// Desactivado: gris claro de fondo con texto gris algo más oscuro, igual en todas las variantes.
// Así no se confunde con "cargando", que conserva el color de su variante.
const disabledClasses = 'cursor-not-allowed bg-gray-200 text-gray-500'

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-5 text-base',
}

const iconSizes: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 }

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'start',
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const iconSize = iconSizes[size]
  const iconElement = loading ? (
    <IconLoader2 size={iconSize} className="animate-spin" aria-hidden="true" />
  ) : Icon ? (
    <Icon size={iconSize} stroke={1.75} aria-hidden="true" />
  ) : null

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        disabled
          ? disabledClasses
          : variantClasses[variant] + (loading ? ' cursor-wait' : ''),
        sizeClasses[size],
        !children ? 'aspect-square px-0' : '',
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {iconPosition === 'start' && iconElement}
      {children}
      {iconPosition === 'end' && iconElement}
    </button>
  )
}
