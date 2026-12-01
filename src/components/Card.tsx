import type { HTMLAttributes, ReactNode } from 'react'
import type { TablerIcon } from '@tabler/icons-react'

type CardVariant = 'outline' | 'elevated'

export type CardProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  /** Título de la tarjeta. */
  title?: string
  /** Nivel del título (h2, h3 o h4) según dónde esté la tarjeta. Por defecto, 3. */
  headingLevel?: 2 | 3 | 4
  /** Texto breve debajo del título. */
  description?: string
  /** Icono de Tabler opcional junto al título. */
  icon?: TablerIcon
  /** Contenido en la esquina superior derecha, por ejemplo un Badge o un Button. */
  actions?: ReactNode
  /** Contenido al pie de la tarjeta, separado por una línea. */
  footer?: ReactNode
  /** `outline` lleva borde; `elevated`, sombra. Por defecto, `outline`. */
  variant?: CardVariant
  children?: ReactNode
}

const variantClasses: Record<CardVariant, string> = {
  outline: 'border border-gray-200',
  elevated: 'shadow-md ring-1 ring-gray-900/5',
}

export function Card({
  title,
  headingLevel = 3,
  description,
  icon: Icon,
  actions,
  footer,
  variant = 'outline',
  className = '',
  children,
  ...props
}: CardProps) {
  const Heading = `h${headingLevel}` as const
  const hasHeader = title || description || Icon || actions

  return (
    <article
      className={[
        'flex flex-col rounded-xl bg-white',
        variantClasses[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {hasHeader && (
        <header className="flex items-start gap-3 p-5 pb-0">
          {Icon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Icon size={22} stroke={1.75} aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {title && (
              <Heading className="text-base font-semibold text-gray-900">
                {title}
              </Heading>
            )}
            {description && (
              <p className="mt-0.5 text-sm text-gray-600">{description}</p>
            )}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </header>
      )}

      {children && <div className="p-5 text-sm text-gray-700">{children}</div>}

      {footer && (
        <footer className="mt-auto border-t border-gray-200 px-5 py-3">
          {footer}
        </footer>
      )}
    </article>
  )
}
