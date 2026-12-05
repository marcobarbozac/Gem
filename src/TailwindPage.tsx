import type { ReactNode } from 'react'
import {
  IconCalendar,
  IconDental,
  IconEye,
  IconHeartbeat,
  IconMicrophone,
  IconNotes,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react'

// Nombres de los colores y tonos que trae Tailwind por defecto.
// Los valores no se escriben aquí: se leen de las variables CSS de Tailwind.
const colors = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink',
  'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive',
  'mist', 'taupe',
]
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

const spacing = [
  0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20,
  24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96,
]

const radii = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']

const textSizes = [
  'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl',
  '8xl', '9xl',
]

const icons = [
  { name: 'IconPill', Icon: IconPill },
  { name: 'IconHeartbeat', Icon: IconHeartbeat },
  { name: 'IconCalendar', Icon: IconCalendar },
  { name: 'IconStethoscope', Icon: IconStethoscope },
  { name: 'IconMicrophone', Icon: IconMicrophone },
  { name: 'IconNotes', Icon: IconNotes },
  { name: 'IconEye', Icon: IconEye },
  { name: 'IconDental', Icon: IconDental },
]

// Lee el valor de una variable CSS de Tailwind (por ejemplo, --radius-lg).
function themeValue(name: string) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function TailwindPage() {
  const spacingUnit = themeValue('--spacing')

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 text-gray-900">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Tailwind</h1>
        <p className="text-gray-600">
          Los valores que trae Tailwind CSS por defecto. Todavía no son los de
          gema DS.
        </p>
      </header>

      <Section title="Paleta de color">
        <div className="overflow-x-auto">
          <table className="border-separate border-spacing-1 text-xs">
            <thead>
              <tr>
                <th scope="col" className="relative">
                  <span className="sr-only">Color</span>
                </th>
                {shades.map((shade) => (
                  <th
                    key={shade}
                    scope="col"
                    className="font-medium text-gray-500"
                  >
                    {shade}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {colors.map((color) => (
                <tr key={color}>
                  <th
                    scope="row"
                    className="pr-3 text-left font-medium whitespace-nowrap"
                  >
                    {color}
                  </th>
                  {shades.map((shade) => {
                    const variable = `--color-${color}-${shade}`
                    return (
                      <td
                        key={shade}
                        className="relative h-10 w-14 min-w-14 rounded-md"
                        style={{ backgroundColor: `var(${variable})` }}
                        title={`${color}-${shade}: ${themeValue(variable)}`}
                      >
                        <span className="sr-only">{`${color}-${shade}`}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Espaciado">
        <p className="text-sm text-gray-600">
          Cada paso multiplica la unidad base, <code>--spacing</code> ={' '}
          <code>{spacingUnit}</code>. Por ejemplo, <code>p-4</code> es 4 × la
          unidad.
        </p>
        <ul className="space-y-1.5 text-sm">
          {spacing.map((step) => (
            <li key={step} className="flex items-center gap-4">
              <span className="w-10 shrink-0 text-right font-mono">
                {step}
              </span>
              <span
                className="h-4 rounded-sm bg-gray-800"
                style={{ width: `calc(var(--spacing) * ${step})` }}
              />
              <span className="font-mono text-gray-500">
                {step * 0.25}rem · {step * 4}px
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Radios">
        <ul className="flex flex-wrap gap-6 text-sm">
          {radii.map((radius) => (
            <li key={radius} className="flex flex-col items-center gap-2">
              <span
                className="size-20 border-2 border-gray-800 bg-gray-100"
                style={{ borderRadius: `var(--radius-${radius})` }}
              />
              <span className="font-mono">rounded-{radius}</span>
              <span className="font-mono text-gray-500">
                {themeValue(`--radius-${radius}`)}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Tamaños de texto">
        <ul className="space-y-3">
          {textSizes.map((size) => (
            <li key={size} className="flex items-baseline gap-4">
              <span className="w-24 shrink-0 font-mono text-sm text-gray-500">
                text-{size}
                <br />
                {themeValue(`--text-${size}`)}
              </span>
              <span
                className="truncate"
                style={{
                  fontSize: `var(--text-${size})`,
                  lineHeight: `var(--text-${size}--line-height)`,
                }}
              >
                Tu próxima cita
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Iconos (Tabler)">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {icons.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4"
            >
              <Icon size={32} stroke={1.5} aria-hidden="true" />
              <span className="font-mono text-xs">{name}</span>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  )
}

export default TailwindPage
