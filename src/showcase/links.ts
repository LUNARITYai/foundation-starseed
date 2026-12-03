/** The studio that designed and built the system. */
export const LUNARITY_URL = 'https://lunarity.ai'

/** Public GitHub repository. */
export const GITHUB_URL = 'https://github.com/LUNARITYai/foundation-starseed'

/**
 * Storybook. In production it is deployed next to the app (under
 * `<base>/storybook/`); in development it runs on its own port.
 */
export const STORYBOOK_URL = import.meta.env.DEV
  ? 'http://localhost:6006'
  : `${import.meta.env.BASE_URL}storybook/`
