import { Avatar, AvatarFallback } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Avatar',
  source: 'ui/avatar.tsx',
  group: 'Data display',
  summary:
    'A person or workspace as an image, falling back to initials while it loads or when it fails. Initials are set in mono.',
  a11y: 'When the avatar is the only identification, give it an aria-label or place the name next to it.',
  examples: [
    {
      title: 'Sizes',
      render: () => (
        <>
          <Avatar size="sm">
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>AT</AvatarFallback>
          </Avatar>
        </>
      ),
    },
  ],
})
