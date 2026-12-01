import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconAlertCircle, IconCheck } from '@tabler/icons-react'
import { Badge } from './Badge'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Pendiente' },
  argTypes: {
    icon: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = { args: { children: 'Neutral' } }

export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      <Badge {...args} tone="neutral">
        Neutral
      </Badge>
      <Badge {...args} tone="info">
        Info
      </Badge>
      <Badge {...args} tone="success">
        Tomada
      </Badge>
      <Badge {...args} tone="warning">
        Pendiente
      </Badge>
      <Badge {...args} tone="danger">
        Fuera de rango
      </Badge>
    </div>
  ),
}

export const WithIcon: Story = {
  render: (args) => (
    <div className="flex gap-2">
      <Badge {...args} tone="success" icon={IconCheck}>
        Tomada
      </Badge>
      <Badge {...args} tone="danger" icon={IconAlertCircle}>
        Fuera de rango
      </Badge>
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Badge {...args} size="sm">
        Small (sm)
      </Badge>
      <Badge {...args} size="md">
        Medium (md)
      </Badge>
    </div>
  ),
}
