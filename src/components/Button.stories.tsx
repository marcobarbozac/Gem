import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconArrowRight, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Añadir cita' },
  argTypes: {
    icon: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** El botón por defecto. Cambia sus opciones en el panel de controles. */
export const Primary: Story = {}

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Cancelar' },
}

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Ver todo' },
}

export const Danger: Story = {
  args: { variant: 'danger', children: 'Eliminar', icon: IconTrash },
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex gap-3">
      <Button {...args} icon={IconPlus} />
      <Button {...args} icon={IconArrowRight} iconPosition="end">
        Siguiente
      </Button>
    </div>
  ),
}

/** Sin texto: necesita `aria-label` para los lectores de pantalla. */
export const SoloIcono: Story = {
  name: 'Solo icono',
  args: { icon: IconPlus, children: undefined, 'aria-label': 'Añadir' },
}

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">
        Pequeño (sm)
      </Button>
      <Button {...args} size="md">
        Mediano (md)
      </Button>
      <Button {...args} size="lg">
        Grande (lg)
      </Button>
    </div>
  ),
}

export const Cargando: Story = {
  args: { loading: true, children: 'Guardando' },
}

export const Desactivado: Story = {
  args: { disabled: true },
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true },
  parameters: { layout: 'padded' },
}
