import type { HTMLAttributes } from 'react'
import type { TablerIcon } from '@tabler/icons-react'

type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type BadgeSize = 'sm' | 'md'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Qué tipo de estado comunica. Por defecto, `neutral`. */
  tone?: BadgeTone
  /** Tamaño de la etiqueta. Por defecto, `md`. */
  size?: BadgeSize
  /** Icono de Tabler opcional antes del texto. */
  icon?: TablerIcon
}

// Colores provisionales de la paleta de Tailwind. Todavía no son tokens de gema DS.
const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-gray-100 text-gray-800 ring-gray-300',
  info: 'bg-sky-50 text-sky-800 ring-sky-200',
  success: 'bg-green-50 text-green-800 ring-green-200',
  warning: 'bg-amber-50 text-amber-800 ring-amber-200',
  danger: 'bg-red-50 text-red-800 ring-red-200',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

export function Badge({
  tone = 'neutral',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full font-medium whitespace-nowrap ring-1 ring-inset',
        toneClasses[tone],
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {Icon && (
        <Icon size={size === 'sm' ? 12 : 14} stroke={2} aria-hidden="true" />
      )}
      {children}
    </span>
  )
}
