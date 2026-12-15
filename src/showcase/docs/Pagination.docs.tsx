import { useState } from 'react'
import { Pagination } from '@/components'
import { defineDoc } from '../registry/types'

function Demo() {
  const [page, setPage] = useState(5)
  return <Pagination page={page} pageCount={12} onPageChange={setPage} />
}

export default defineDoc({
  name: 'Pagination',
  source: 'ui/Pagination.tsx',
  group: 'Navigation',
  summary:
    'Move through the pages of a list. Give it the current page and the page count; it decides which numbers to show and where to leave gaps.',
  a11y: 'A navigation landmark named "Pagination"; pass aria-label to tell several apart. The current page has aria-current="page", and at the ends previous and next are marked aria-disabled but stay focusable. Pages are buttons, or links with `getHref`.',
  imports: ['Pagination'],
  examples: [
    {
      title: 'Controlled',
      render: () => <Demo />,
      code: `const [page, setPage] = useState(5)

<Pagination page={page} pageCount={12} onPageChange={setPage} />`,
    },
    {
      title: 'Few pages, and more siblings',
      layout: 'fill',
      render: () => (
        <>
          <Pagination page={2} pageCount={4} aria-label="Few pages" />
          <Pagination
            page={10}
            pageCount={20}
            siblingCount={2}
            aria-label="More siblings"
          />
        </>
      ),
    },
    {
      title: 'As links',
      render: () => (
        <Pagination
          page={1}
          pageCount={3}
          getHref={() => '#/components/pagination'}
          aria-label="Linked pages"
        />
      ),
      code: `<Pagination page={1} pageCount={3} getHref={(page) => \`?page=\${page}\`} />`,
    },
  ],
})
