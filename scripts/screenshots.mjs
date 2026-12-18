// Regenerates the README screenshots in docs/images/.
// Usage: pnpm screenshots (run before tagging a release)
//
// Starts the showcase on a free port, opens it in Playwright's Chromium at a
// fixed size, clock and theme, and overwrites one PNG per shot below.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'docs/images')

// The README embeds these files; keep the names in step with it. `target`
// scrolls an element to just below the sticky header.
const shots = [
  { file: 'overview-light.png', hash: '#/overview', theme: 'light' },
  { file: 'overview-dark.png', hash: '#/overview', theme: 'dark' },
  {
    file: 'components-light.png',
    hash: '#/components',
    theme: 'light',
    target: '#actions',
  },
  { file: 'tokens-dark.png', hash: '#/tokens', theme: 'dark' },
  {
    file: 'example-light.png',
    hash: '#/example',
    theme: 'light',
    target: '[aria-label="Example: project settings"]',
  },
  {
    file: 'deployments-dark.png',
    hash: '#/example',
    theme: 'dark',
    target: '[aria-label="Example: deployments"]',
  },
  {
    file: 'settings-shell-light.png',
    hash: '#/example',
    theme: 'light',
    target: '[aria-label="Example: settings in an app shell"]',
  },
]

// A fixed date keeps calendars and relative times identical between runs.
const fixedTime = new Date('2026-01-15T10:00:00Z')

const server = await createServer({
  root,
  logLevel: 'error',
  server: { port: 0, strictPort: false },
})
await server.listen()
const base = server.resolvedUrls.local[0]

const browser = await chromium.launch()
try {
  for (const shot of shots) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    })
    await context.clock.setFixedTime(fixedTime)
    await context.addInitScript(
      (theme) => localStorage.setItem('theme', theme),
      shot.theme,
    )
    const page = await context.newPage()
    await page.goto(base + shot.hash, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    if (shot.target) {
      await page.locator(shot.target).first().waitFor()
      await page.evaluate((selector) => {
        const header = document.querySelector('header')?.offsetHeight ?? 0
        const top = document.querySelector(selector).getBoundingClientRect().top
        window.scrollTo(0, window.scrollY + top - header - 16)
      }, shot.target)
    }
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(outDir, shot.file) })
    await context.close()
    console.log(`docs/images/${shot.file}`)
  }
} finally {
  await browser.close()
  await server.close()
}
