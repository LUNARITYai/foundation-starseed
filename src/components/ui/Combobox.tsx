import { forwardRef, useState, type ButtonHTMLAttributes } from 'react'
import { defaultFilter } from 'cmdk'
import { Check, ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'
import { fieldControl } from '@/lib/styles'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

interface ComboboxOption {
  value: string
  label: string
}

interface ComboboxProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue'
> {
  options: ComboboxOption[]
  /** The selected option's value. Pass `''` for no selection. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the search text, for filtering `options` yourself. */
  onSearchChange?: (search: string) => void
  /**
   * Set to `false` to show `options` exactly as passed, for results filtered
   * elsewhere (a server, for example).
   */
  shouldFilter?: boolean
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
}

const Combobox = forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value: valueProp,
      defaultValue,
      onValueChange,
      onSearchChange,
      shouldFilter = true,
      placeholder = 'Select an option',
      searchPlaceholder = 'Search…',
      emptyText = 'No results.',
      className,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false)
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
    const value = valueProp ?? uncontrolledValue
    const [search, setSearch] = useState('')

    // The selected option can leave `options` when they are filtered outside,
    // so remember the last one seen to keep its label on the trigger.
    const found = options.find((option) => option.value === value)
    const [remembered, setRemembered] = useState(found)
    if (
      found &&
      (found.value !== remembered?.value || found.label !== remembered.label)
    ) {
      setRemembered(found)
    }
    const selected =
      found ?? (remembered?.value === value ? remembered : undefined)

    const changeSearch = (next: string) => {
      setSearch(next)
      onSearchChange?.(next)
    }

    // Each opening starts with an empty search. Clearing on open, not on close,
    // keeps the list still while it fades out.
    const changeOpen = (next: boolean) => {
      if (next && search) changeSearch('')
      setOpen(next)
    }

    return (
      <Popover open={open} onOpenChange={changeOpen}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            type="button"
            role="combobox"
            className={cn(
              'flex h-10 cursor-pointer items-center justify-between gap-2',
              fieldControl,
              !selected && 'text-muted-foreground',
              className,
            )}
            {...props}
            onKeyDown={(event) => {
              onKeyDown?.(event)
              if (event.defaultPrevented) return
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault()
                changeOpen(true)
              }
            }}
          >
            <span className="truncate">{selected?.label ?? placeholder}</span>
            <ChevronDown
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          // The popup is a dialog, so it needs a name of its own.
          aria-label={searchPlaceholder}
          align="start"
          className="w-(--radix-popover-trigger-width) p-0"
        >
          <Command
            label={searchPlaceholder}
            shouldFilter={shouldFilter}
            // Start on the current selection instead of the first option.
            defaultValue={value}
            // Match what the user reads, not the value behind it.
            filter={(_, search, keywords = []) =>
              defaultFilter(keywords.join(' '), search, [])
            }
          >
            <CommandInput
              placeholder={searchPlaceholder}
              value={search}
              onValueChange={changeSearch}
            />
            {/* Beside the list, not in it: a listbox may only hold options.
                The wrapper is always there, so the text is announced. */}
            <div role="status">
              <CommandEmpty>{emptyText}</CommandEmpty>
            </div>
            <CommandList>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    keywords={[option.label]}
                    aria-checked={option.value === value || undefined}
                    className="pl-8"
                    onSelect={() => {
                      setUncontrolledValue(option.value)
                      if (option.value !== value) onValueChange?.(option.value)
                      setOpen(false)
                    }}
                  >
                    {option.value === value && (
                      <Check
                        className="absolute left-2 text-foreground"
                        aria-hidden
                      />
                    )}
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  },
)
Combobox.displayName = 'Combobox'

export { Combobox }
export type { ComboboxProps, ComboboxOption }
