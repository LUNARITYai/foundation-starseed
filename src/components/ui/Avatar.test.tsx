import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'

describe('Avatar', () => {
  // jsdom never loads images, so Radix shows the fallback.
  it('shows the fallback when the image is unavailable', () => {
    render(
      <Avatar>
        <AvatarImage src="/missing.png" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    )
    expect(screen.getByText('AL')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    )
    await expectNoAxeViolations(container)
  })
})
