/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { site } from './src/site'

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url))

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')

/** Fills the %SITE_*% placeholders in index.html from the site configuration. */
function siteMetadata(): Plugin {
  const values = {
    '%SITE_NAME%': site.name,
    '%SITE_AUTHOR%': site.author.name,
    // Link previews need an absolute URL; the image is public/og.png.
    '%SITE_OG_IMAGE%': `${site.siteUrl.replace(/\/?$/, '/')}og.png`,
  }
  return {
    name: 'site-metadata',
    transformIndexHtml: (html) =>
      Object.entries(values).reduce(
        (result, [placeholder, value]) =>
          result.replaceAll(placeholder, () => escapeHtml(value)),
        html,
      ),
  }
}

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
