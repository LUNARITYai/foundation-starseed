import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb'

const Trail = () => (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="/">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbEllipsis />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Settings</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

describe('Breadcrumb', () => {
  it('is a labelled navigation landmark with an ordered list', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>Home</BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    )
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    const list = within(nav).getByRole('list')
    expect(list.tagName).toBe('OL')
    expect(within(list).getByRole('listitem')).toHaveTextContent('Home')
  })

  it('renders a link to a parent page', () => {
    render(<BreadcrumbLink href="/projects">Projects</BreadcrumbLink>)
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/projects',
    )
  })

  it('renders a router link passed via asChild, styled like its own', () => {
    const RouterLink = forwardRef<
      HTMLAnchorElement,
      ComponentPropsWithoutRef<'a'> & { to: string }
    >(({ to, ...props }, ref) => <a ref={ref} href={`#${to}`} {...props} />)

    render(
      <>
        <BreadcrumbLink href="/plain">Plain</BreadcrumbLink>
        <BreadcrumbLink asChild>
          <RouterLink to="/routed">Routed</RouterLink>
        </BreadcrumbLink>
      </>,
    )
    const routed = screen.getByRole('link', { name: 'Routed' })
    expect(routed).toHaveAttribute('href', '#/routed')
    expect(routed.className).toBe(
      screen.getByRole('link', { name: 'Plain' }).className,
    )
  })

  it('marks the current page and does not make it a link', () => {
    render(<BreadcrumbPage>Settings</BreadcrumbPage>)
    expect(screen.getByText('Settings')).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('does not announce separators, default or custom', () => {
    render(
      <BreadcrumbList>
        <BreadcrumbItem>Home</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>Projects</BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>Settings</BreadcrumbItem>
      </BreadcrumbList>,
    )
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(
      ['Home', 'Projects', 'Settings'],
    )
    expect(screen.getByText('/')).toHaveAttribute('aria-hidden', 'true')
  })

  it('says that levels are left out where it shows an ellipsis', () => {
    render(
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
      </BreadcrumbList>,
    )
    expect(screen.getByRole('listitem')).toHaveTextContent('More')
  })

  it('tabs through the links and skips the current page', async () => {
    const user = userEvent.setup()
    render(<Trail />)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveFocus()
    await user.tab()
    expect(document.body).toHaveFocus()
  })

  it('has no axe violations', async () => {
    const { container } = render(<Trail />)
    await expectNoAxeViolations(container)
  })
})
