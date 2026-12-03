import type { Meta, StoryObj } from '@storybook/react-vite'
import { toast } from 'sonner'
import { Button } from './Button'
import { Toaster } from './sonner'

const meta = {
  title: 'Feedback/Toaster',
  component: Toaster,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast('Settings saved')}>
      Show toast
    </Button>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('Invite sent', { description: 'ada@example.com can join now.' })
      }
    >
      Show toast
    </Button>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('Member removed', {
          action: { label: 'Undo', onClick: () => toast.success('Restored') },
        })
      }
    >
      Show toast
    </Button>
  ),
}

/** Fires one toast per status on mount so all of them can be inspected. */
export const Overview: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="outline"
        onClick={() => {
          toast('Default', { description: 'A neutral message.' })
          toast.success('Success', { description: 'Tokens built.' })
          toast.info('Info', { description: 'A new theme is available.' })
          toast.warning('Warning', { description: 'Contrast is low.' })
          toast.error('Error', { description: 'The build failed.' })
        }}
      >
        Show all toasts
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.click()
  },
}
