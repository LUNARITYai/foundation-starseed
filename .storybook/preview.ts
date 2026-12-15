import type { Preview } from '@storybook/react-vite'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import { addons } from 'storybook/preview-api'
import '../src/styles/globals.css'
import './storybook.css'

// MDX pages have no stories, so the decorator below never runs for them. Follow
// the toolbar's theme global directly so docs pages switch theme too.
const applyTheme = ({ globals }: { globals?: { theme?: string } }) => {
  if (globals?.theme) document.documentElement.dataset.theme = globals.theme
}
const channel = addons.getChannel()
channel.on('setGlobals', applyTheme)
channel.on('globalsUpdated', applyTheme)

const preview: Preview = {
  decorators: [
    // The toolbar switch sets data-theme on <html>, the same attribute the app
    // uses, so stories render with exactly the production theme tokens.
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Accessibility violations fail the story tests.
    a11y: {
      test: 'error',
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Tokens',
          ['Colors', 'Typography', 'Spacing', 'Radius', 'Shadows', 'Motion'],
          'Typography',
          'Layout',
          'Actions',
          'Forms',
          'Data display',
          'Feedback',
          'Navigation',
          'Overlays',
        ],
      },
    },
  },
}

export default preview
