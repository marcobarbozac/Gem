import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconSearch } from '@tabler/icons-react'
import { Input } from './Input'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre del medicamento', placeholder: 'Ibuprofeno' },
  argTypes: {
    icon: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const PorDefecto: Story = { name: 'Por defecto' }

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: { label: 'Correo', hint: 'Te avisaremos de tus citas aquí.', placeholder: '' },
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Buscar', icon: IconSearch, placeholder: 'Medicamento, cita…' },
}

export const Obligatorio: Story = {
  args: { required: true },
}

export const ConError: Story = {
  name: 'Con error',
  args: { label: 'Dosis', defaultValue: 'dos', error: 'Escribe la dosis en mg.' },
}

export const Desactivado: Story = {
  args: { disabled: true, defaultValue: 'No editable' },
}

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} size="sm" label="Pequeño (sm)" />
      <Input {...args} size="md" label="Mediano (md)" />
      <Input {...args} size="lg" label="Grande (lg)" />
    </div>
  ),
}
