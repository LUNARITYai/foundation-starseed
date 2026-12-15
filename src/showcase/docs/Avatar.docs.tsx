import amara from '@/assets/avatars/joecalih.webp'
import noah from '@/assets/avatars/mishaal-zahed.webp'
import { Avatar, AvatarFallback, AvatarImage } from '@/components'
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
      title: 'Photo',
      render: () => (
        <>
          <Avatar>
            <AvatarImage src={amara} alt="Amara Osei" />
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={noah} alt="Noah Reyes" />
            <AvatarFallback>NR</AvatarFallback>
          </Avatar>
        </>
      ),
    },
    {
      title: 'Sizes',
      render: () => (
        <>
          <Avatar size="sm">
            <AvatarImage src={amara} alt="Amara Osei" />
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={amara} alt="Amara Osei" />
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage src={amara} alt="Amara Osei" />
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
        </>
      ),
    },
    {
      title: 'Fallback',
      description:
        'Initials show while the image loads and stay when it fails, here a broken address.',
      render: () => (
        <>
          <Avatar>
            <AvatarImage src="/missing-photo.webp" alt="Grace Hopper" />
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>AT</AvatarFallback>
          </Avatar>
        </>
      ),
    },
  ],
})
