import { Avatar, AvatarFallback, Skeleton, Stack } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Skeleton',
  source: 'ui/skeleton.tsx',
  group: 'Data display',
  summary:
    'A placeholder in the shape of content that is still loading. Size it with utilities to match what will replace it.',
  a11y: 'Decorative. Set aria-busy on the loading region so assistive tech knows content is coming.',
  examples: [
    {
      title: 'A loading row',
      layout: 'stack',
      render: () => (
        <Stack direction="row" gap={3} align="center" aria-busy="true">
          <Avatar>
            <AvatarFallback>…</AvatarFallback>
          </Avatar>
          <Stack gap={2} className="flex-1">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </Stack>
        </Stack>
      ),
    },
  ],
})
