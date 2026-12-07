/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { fillSiteMetadata } from './src/siteMetadata'

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url))

/** Fills index.html from the site configuration. */
const siteMetadata = (): Plugin => ({
  name: 'site-metadata',
  transformIndexHtml: fillSiteMetadata,
})

export default defineConfig({
  // GitHub Pages serves the site under /<repo>/. The deploy workflow sets
  // VITE_BASE; locally the app is served from the root.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss(), siteMetadata()],
  resolve: {
    alias: { '@': path.resolve(dirname, './src') },
  },
  build: {
    rollupOptions: {
      output: {
        // Vendor code changes far less often than app code: separate chunks
        // keep it cached across deploys.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (
            /node_modules\/(\.pnpm\/)?(react|react-dom|scheduler)[@/]/.test(id)
          )
            return 'react'
          if (id.includes('@radix-ui') || id.includes('radix-ui'))
            return 'radix'
          return undefined
        },
      },
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          setupFiles: './src/test/setup.ts',
          include: ['src/**/*.test.{ts,tsx}'],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: ['.storybook/vitest.setup.ts'],
        },
      },
    ],
  },
})
