import { useState } from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Home, Settings } from 'lucide-react'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarGroupTrigger,
  SidebarHeader,
  SidebarItem,
  SidebarMenu,
  SidebarProvider,
  SidebarTrigger,
} from './sidebar'

type ProviderProps = Omit<
  React.ComponentProps<typeof SidebarProvider>,
  'children'
>

function Example(props: ProviderProps) {
  return (
    <SidebarProvider {...props}>
      <SidebarTrigger />
      <Sidebar aria-label="Main">
        <SidebarHeader>Starseed</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarItem asChild active tooltip="Dashboard">
                <a href="#dashboard">
                  <Home aria-hidden />
                  <span>Dashboard</span>
                </a>
              </SidebarItem>
              <SidebarItem asChild tooltip="Settings">
                <a href="#settings">
                  <Settings aria-hidden />
                  <span>Settings</span>
                </a>
              </SidebarItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupTrigger>Projects</SidebarGroupTrigger>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarItem asChild tooltip="Alpha">
                  <a href="#alpha">
                    <Home aria-hidden />
                    <span>Alpha</span>
                  </a>
                </SidebarItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>Account</SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

describe('Sidebar', () => {
  it('is a named navigation landmark with header and footer content', () => {
    render(<Example />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByText('Starseed')).toBeInTheDocument()
    expect(within(nav).getByText('Account')).toBeInTheDocument()
  })

  it('marks only the active item as the current page', () => {
    render(<Example />)
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'Settings' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('keeps a custom link as the item element', () => {
    render(<Example />)
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute(
      'href',
      '#settings',
    )
  })

  it('collapses and expands a group from its trigger', async () => {
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Projects' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByRole('link', { name: 'Alpha' }),
    ).not.toBeInTheDocument()
    await userEvent.click(trigger)
    expect(screen.getByRole('link', { name: 'Alpha' })).toBeInTheDocument()
  })

  it('collapses to a rail from the trigger and shows labels in tooltips', async () => {
    render(<Example />)
    const toggle = screen.getByRole('button', { name: 'Toggle sidebar' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    // the link keeps its name without the visible text
    await userEvent.hover(screen.getByRole('link', { name: 'Settings' }))
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Settings')
  })

  it('keeps group items reachable in the rail', async () => {
    render(<Example defaultOpen={false} />)
    expect(screen.getByRole('link', { name: 'Alpha' })).toBeInTheDocument()
  })

  it('does not show tooltips while expanded', async () => {
    render(<Example />)
    await userEvent.hover(screen.getByRole('link', { name: 'Settings' }))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('can start collapsed (uncontrolled)', () => {
    render(<Example defaultOpen={false} />)
    expect(
      screen.getByRole('button', { name: 'Toggle sidebar' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('reports changes and follows the value when controlled', async () => {
    const onOpenChange = vi.fn()
    function Controlled() {
      const [open, setOpen] = useState(true)
      return (
        <Example
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next)
            setOpen(next)
          }}
        />
      )
    }
    render(<Controlled />)
    await userEvent.click(
      screen.getByRole('button', { name: 'Toggle sidebar' }),
    )
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(
      screen.getByRole('button', { name: 'Toggle sidebar' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('does not move on its own while controlled', async () => {
    render(<Example open onOpenChange={() => {}} />)
    await userEvent.click(
      screen.getByRole('button', { name: 'Toggle sidebar' }),
    )
    expect(
      screen.getByRole('button', { name: 'Toggle sidebar' }),
    ).toHaveAttribute('aria-expanded', 'true')
  })

  describe('on a narrow screen', () => {
    it('opens as a sheet from the trigger and closes when an item is chosen', async () => {
      render(<Example mobile />)
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
      const toggle = screen.getByRole('button', { name: 'Toggle sidebar' })
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await userEvent.click(toggle)
      const dialog = screen.getByRole('dialog')
      expect(
        within(dialog).getByRole('navigation', { name: 'Main' }),
      ).toBeInTheDocument()
      await userEvent.click(
        within(dialog).getByRole('link', { name: 'Settings' }),
      )
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('has no axe violations', async () => {
    const { container } = render(<Example />)
    await expectNoAxeViolations(container)
  })

  it('has no axe violations when collapsed', async () => {
    const { container } = render(<Example defaultOpen={false} />)
    await expectNoAxeViolations(container)
  })
})
