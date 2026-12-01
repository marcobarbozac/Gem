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

export const Default: Story = {}

export const WithHint: Story = {
  args: { label: 'Correo', hint: 'Te avisaremos de tus citas aquí.', placeholder: '' },
}

export const WithIcon: Story = {
  args: { label: 'Buscar', icon: IconSearch, placeholder: 'Medicamento, cita…' },
}

export const Required: Story = {
  args: { required: true },
}

export const WithError: Story = {
  args: { label: 'Dosis', defaultValue: 'dos', error: 'Escribe la dosis en mg.' },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'No editable' },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} size="sm" label="Small (sm)" />
      <Input {...args} size="md" label="Medium (md)" />
      <Input {...args} size="lg" label="Large (lg)" />
    </div>
  ),
}
