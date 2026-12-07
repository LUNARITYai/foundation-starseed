import { site } from '@/site'

/** Whoever designed and built the system. */
export const AUTHOR_URL = site.author.url

/** Public GitHub repository. */
export const GITHUB_URL = site.repositoryUrl

/**
 * Storybook. In production it is deployed next to the app (under
 * `<base>/storybook/`); in development it runs on its own port.
 */
export const STORYBOOK_URL = import.meta.env.DEV
  ? 'http://localhost:6006'
  : `${import.meta.env.BASE_URL}storybook/`
