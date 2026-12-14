import { describe, expect, it } from 'vitest'
import { Plus } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  CardContent,
  Combobox,
  Stack,
  Tabs,
} from '@/components'
import { toJsx, usedLibraryNames } from './jsx'

describe('toJsx', () => {
  it('prints props and text children on one line when they fit', () => {
    expect(
      toJsx(
        <Button variant="outline" size="sm">
          Save
        </Button>,
      ),
    ).toBe('<Button variant="outline" size="sm">Save</Button>')
  })

  it('prints true as a bare prop and other values in braces', () => {
    expect(toJsx(<Button loading>Save</Button>)).toBe(
      '<Button loading>Save</Button>',
    )
    expect(toJsx(<Stack gap={4} wrap={false} />)).toBe(
      '<Stack gap={4} wrap={false} />',
    )
  })

  it('unwraps a top-level fragment into siblings', () => {
    expect(
      toJsx(
        <>
          <Badge>One</Badge>
          <Badge variant="outline">Two</Badge>
        </>,
      ),
    ).toBe('<Badge>One</Badge>\n<Badge variant="outline">Two</Badge>')
  })

  it('nests children with indentation', () => {
    expect(
      toJsx(
        <Card>
          <CardContent>Body</CardContent>
        </Card>,
      ),
    ).toBe('<Card>\n  <CardContent>Body</CardContent>\n</Card>')
  })

  it('names library components by identity, including aliased primitives', () => {
    expect(toJsx(<Tabs defaultValue="a" />)).toBe('<Tabs defaultValue="a" />')
  })

  it('prints icon components by display name and objects as literals', () => {
    expect(toJsx(<Plus aria-hidden />)).toBe('<Plus aria-hidden />')
    expect(toJsx(<div style={{ width: '50%' }} />)).toBe(
      "<div style={{ width: '50%' }} />",
    )
  })

  it('quotes text that JSX would misread', () => {
    expect(toJsx(<Badge>{'a < b'}</Badge>)).toBe("<Badge>{'a < b'}</Badge>")
  })

  it('breaks long prop lists onto separate lines', () => {
    const code = toJsx(
      <Button
        variant="outline"
        size="sm"
        aria-label="A fairly long accessible label"
        className="mt-4 w-full"
      >
        Save
      </Button>,
    )
    expect(code.split('\n').length).toBeGreaterThan(3)
    expect(code).toContain('  variant="outline"')
    expect(code.endsWith('</Button>')).toBe(true)
  })

  it('skips key and ref', () => {
    expect(toJsx(<Badge key="x">A</Badge>)).toBe('<Badge>A</Badge>')
  })
})

describe('usedLibraryNames', () => {
  it('collects library components at any depth, ignoring DOM and icons', () => {
    const used = usedLibraryNames(
      <Card>
        <div>
          <Button>
            <Plus />
          </Button>
        </div>
      </Card>,
    )
    expect([...used].sort()).toEqual(['Button', 'Card'])
  })

  it('steps over props that hold plain data', () => {
    const used = usedLibraryNames(
      <Combobox options={[{ value: 'a', label: 'A' }]} />,
    )
    expect([...used]).toEqual(['Combobox'])
  })

  it('writes dates as constructor calls, also inside objects', () => {
    const Picker: (props: { value: unknown }) => null = () => null
    expect(toJsx(<Picker value={new Date(2026, 11, 14)} />)).toBe(
      '<Picker value={new Date(2026, 11, 14)} />',
    )
    expect(toJsx(<Picker value={{ from: new Date(2027, 0, 2) }} />)).toBe(
      '<Picker value={{ from: new Date(2027, 0, 2) }} />',
    )
  })
})
