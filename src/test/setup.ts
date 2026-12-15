import '@testing-library/jest-dom/vitest'

// Radix UI uses pointer/scroll APIs not available in jsdom
window.HTMLElement.prototype.hasPointerCapture = () => false
window.HTMLElement.prototype.setPointerCapture = () => {}
window.HTMLElement.prototype.releasePointerCapture = () => {}
window.HTMLElement.prototype.scrollIntoView = () => {}

// jsdom has no ResizeObserver; Radix (checkbox, switch, popper) and cmdk
// (Command, Combobox) observe sizes, and cmdk also calls scrollIntoView above.
if (typeof window.ResizeObserver === 'undefined') {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}

// Newer Node versions define a global `localStorage` that shadows jsdom's and
// is unusable without --localstorage-file; install a simple in-memory one.
if (typeof window.localStorage?.getItem !== 'function') {
  const store = new Map<string, string>()
  const storage: Storage = {
    get length() {
      return store.size
    },
    clear: () => store.clear(),
    getItem: (key) => store.get(key) ?? null,
    key: (index) => [...store.keys()][index] ?? null,
    removeItem: (key) => void store.delete(key),
    setItem: (key, value) => void store.set(key, String(value)),
  }
  Object.defineProperty(window, 'localStorage', {
    value: storage,
    configurable: true,
  })
}

// jsdom has no matchMedia; report "no match" (light, motion allowed).
if (typeof window.matchMedia !== 'function') {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}
