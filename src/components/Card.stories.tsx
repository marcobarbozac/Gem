import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendar, IconPill } from '@tabler/icons-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: {
    title: 'Ibuprofeno 600 mg',
    description: 'Cada 8 horas',
    children: 'Próxima toma a las 16:00.',
  },
  argTypes: {
    icon: { control: false },
    actions: { control: false },
    footer: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Outline: Story = {}

export const Elevated: Story = {
  args: { variant: 'elevated' },
}

export const WithIcon: Story = {
  args: { icon: IconPill },
}

export const Complete: Story = {
  args: {
    icon: IconPill,
    actions: (
      <Badge tone="success" size="sm">
        Activa
      </Badge>
    ),
    footer: (
      <Button size="sm" variant="ghost">
        Ver receta
      </Button>
    ),
  },
}

export const ContentOnly: Story = {
  args: {
    title: undefined,
    description: undefined,
    children: 'Una tarjeta sin cabecera, solo con contenido.',
  },
}

export const Appointment: Story = {
  args: {
    variant: 'elevated',
    icon: IconCalendar,
    title: 'Dentista',
    description: '12 de diciembre, 10:30',
    children: 'Clínica Centro, consulta 3.',
  },
}
