import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { getPaginationRange, Pagination } from './Pagination'

describe('getPaginationRange', () => {
  it('is just the one page when there is one', () => {
    expect(getPaginationRange(1, 1)).toEqual([1])
  })

  it('lists every page when there are few', () => {
    expect(getPaginationRange(2, 5)).toEqual([1, 2, 3, 4, 5])
  })

  it('collapses the far end on the first page', () => {
    expect(getPaginationRange(1, 10)).toEqual([1, 2, 'ellipsis', 10])
  })

  it('collapses both sides of a page in the middle', () => {
    expect(getPaginationRange(5, 10)).toEqual([
      1,
      'ellipsis',
      4,
      5,
      6,
      'ellipsis',
      10,
    ])
  })

  it('collapses the near end on the last page', () => {
    expect(getPaginationRange(10, 10)).toEqual([1, 'ellipsis', 9, 10])
  })

  it('shows a lone hidden page instead of an ellipsis', () => {
    expect(getPaginationRange(4, 10)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 10])
  })

  it('shows as many siblings as asked for', () => {
    expect(getPaginationRange(10, 20, 0)).toEqual([
      1,
      'ellipsis',
      10,
      'ellipsis',
      20,
    ])
    expect(getPaginationRange(10, 20, 2)).toEqual([
      1,
      'ellipsis',
      8,
      9,
      10,
      11,
      12,
      'ellipsis',
      20,
    ])
  })

  it('treats a page outside the range as the nearest end', () => {
    expect(getPaginationRange(99, 10)).toEqual([1, 'ellipsis', 9, 10])
    expect(getPaginationRange(0, 10)).toEqual([1, 2, 'ellipsis', 10])
  })

  it('is empty when there are no pages', () => {
    expect(getPaginationRange(1, 0)).toEqual([])
  })
})

const button = (name: string) => screen.getByRole('button', { name })

describe('Pagination', () => {
  it('is a labelled navigation landmark with the current page marked', () => {
    render(<Pagination page={2} pageCount={3} />)
    const nav = screen.getByRole('navigation', { name: 'Pagination' })
    expect(within(nav).getByRole('button', { name: 'Page 2' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(button('Page 1')).not.toHaveAttribute('aria-current')
  })

  it('takes another label for the landmark', () => {
    render(<Pagination page={1} pageCount={3} aria-label="Results pages" />)
    expect(
      screen.getByRole('navigation', { name: 'Results pages' }),
    ).toBeInTheDocument()
  })

  it('tells assistive tech that pages are left out', () => {
    render(<Pagination page={1} pageCount={10} />)
    expect(screen.getByText('More pages')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
  })
})

/** A consumer that keeps the page in state, as a real screen would. */
function Paged({ start = 1, pageCount = 10, onPageChange = vi.fn() }) {
  const [page, setPage] = useState(start)
  return (
    <Pagination
      page={page}
      pageCount={pageCount}
      onPageChange={(next) => {
        onPageChange(next)
        setPage(next)
      }}
    />
  )
}

const currentPage = () =>
  screen.getByRole('button', { current: 'page' }).textContent

/** A step at an end: still focusable, marked as unavailable. */
const expectUnavailable = (element: HTMLElement) =>
  expect(element).toHaveAttribute('aria-disabled', 'true')
const expectAvailable = (element: HTMLElement) =>
  expect(element).not.toHaveAttribute('aria-disabled')

describe('Pagination as a control', () => {
  it('goes to a clicked page, the next one and the previous one', async () => {
    const onPageChange = vi.fn()
    render(<Paged start={5} onPageChange={onPageChange} />)
    await userEvent.click(button('Page 6'))
    await userEvent.click(button('Next page'))
    await userEvent.click(button('Previous page'))
    expect(onPageChange.mock.calls).toEqual([[6], [7], [6]])
    expect(currentPage()).toBe('6')
  })

  it('does not report a change for the current page', async () => {
    const onPageChange = vi.fn()
    render(<Paged start={2} onPageChange={onPageChange} />)
    await userEvent.click(button('Page 2'))
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('marks previous unavailable on the first page and next on the last', async () => {
    render(<Paged pageCount={2} />)
    expectUnavailable(button('Previous page'))
    expectAvailable(button('Next page'))
    await userEvent.click(button('Next page'))
    expectAvailable(button('Previous page'))
    expectUnavailable(button('Next page'))
  })

  it('does nothing when an unavailable step is pressed', async () => {
    const onPageChange = vi.fn()
    render(<Pagination page={1} pageCount={0} onPageChange={onPageChange} />)
    await userEvent.click(button('Previous page'))
    await userEvent.click(button('Next page'))
    expectUnavailable(button('Previous page'))
    expectUnavailable(button('Next page'))
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('keeps focus on next and previous when they reach an end', async () => {
    render(<Paged pageCount={2} />)
    button('Next page').focus()
    await userEvent.keyboard('{Enter}')
    expect(currentPage()).toBe('2')
    expect(button('Next page')).toHaveFocus()

    button('Previous page').focus()
    await userEvent.keyboard(' ')
    expect(currentPage()).toBe('1')
    expect(button('Previous page')).toHaveFocus()
  })

  it('is operable from the keyboard', async () => {
    render(<Paged />)
    await userEvent.tab()
    expect(button('Previous page')).toHaveFocus()
    await userEvent.tab()
    expect(button('Page 1')).toHaveFocus()
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(currentPage()).toBe('2')
    await userEvent.tab()
    await userEvent.keyboard(' ')
    expect(currentPage()).toBe('3')
  })

  it('passes sibling count to the range', () => {
    render(<Pagination page={10} pageCount={20} siblingCount={2} />)
    expect(button('Page 8')).toBeInTheDocument()
    expect(button('Page 12')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(<Pagination page={5} pageCount={10} />)
    await expectNoAxeViolations(container)
  })
})

describe('Pagination with getHref', () => {
  const getHref = (page: number) => `?page=${page}`
  const link = (name: string) => screen.getByRole('link', { name })

  it('renders pages, previous and next as links', () => {
    render(<Pagination page={2} pageCount={3} getHref={getHref} />)
    expect(link('Page 3')).toHaveAttribute('href', '?page=3')
    expect(link('Page 2')).toHaveAttribute('aria-current', 'page')
    expect(link('Previous page')).toHaveAttribute('href', '?page=1')
    expect(link('Next page')).toHaveAttribute('href', '?page=3')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('has a link without a URL at an end', async () => {
    const onPageChange = vi.fn()
    render(
      <Pagination
        page={1}
        pageCount={3}
        getHref={getHref}
        onPageChange={onPageChange}
      />,
    )
    expectUnavailable(link('Previous page'))
    expect(link('Previous page')).not.toHaveAttribute('href')
    await userEvent.click(link('Previous page'))
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('keeps focus on next when a followed link reaches the end', async () => {
    function Routed() {
      const [page, setPage] = useState(1)
      return (
        <Pagination
          page={page}
          pageCount={2}
          getHref={(n) => `#page-${n}`}
          onPageChange={setPage}
        />
      )
    }
    render(<Routed />)
    link('Next page').focus()
    await userEvent.keyboard('{Enter}')
    expectUnavailable(link('Next page'))
    expect(link('Next page')).toHaveFocus()
  })

  it('reports a plain click but not one that opens a new tab', async () => {
    const onPageChange = vi.fn()
    render(
      <Pagination
        page={1}
        pageCount={3}
        getHref={(page) => `#page-${page}`}
        onPageChange={onPageChange}
      />,
    )
    const user = userEvent.setup()
    await user.keyboard('{Meta>}')
    await user.click(link('Page 2'))
    await user.keyboard('{/Meta}')
    expect(onPageChange).not.toHaveBeenCalled()
    await user.click(link('Page 3'))
    expect(onPageChange).toHaveBeenCalledWith(3)
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <Pagination page={1} pageCount={10} getHref={getHref} />,
    )
    await expectNoAxeViolations(container)
  })
})
