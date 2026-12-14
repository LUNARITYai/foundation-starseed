import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Pagination, type PaginationProps } from './Pagination'

const Paged = ({ page: start, ...props }: PaginationProps) => {
  const [page, setPage] = useState(start)
  return <Pagination {...props} page={page} onPageChange={setPage} />
}

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: { page: 1, pageCount: 10 },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: (args) => <Paged {...args} /> }

export const InTheMiddle: Story = {
  args: { page: 10, pageCount: 20 },
  render: (args) => <Paged {...args} />,
}

export const FewPages: Story = {
  args: { page: 2, pageCount: 5 },
  render: (args) => <Paged {...args} />,
}

export const AsLinks: Story = {
  args: { page: 3, getHref: (page) => `?page=${page}` },
}
