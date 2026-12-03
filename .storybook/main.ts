import type { StorybookConfig } from '@storybook/react-vite'
import { mergeConfig } from 'vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.@(mdx|stories.@(js|jsx|mjs|ts|tsx))'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-themes',
  ],
  framework: '@storybook/react-vite',
  viteFinal: (config) =>
    mergeConfig(config, {
      // Storybook's own preview and docs bundles are large by nature; the
      // default 500 kB warning is about app bundles and only adds noise here.
      build: { chunkSizeWarningLimit: 2000 },
    }),
}
export default config
