// Token build. Two Style Dictionary runs share the same primitives and differ
// only in which semantic file they read (light or dark), because both files
// define the same token names. Outputs:
//
//   build/css/variables.css       primitives + light semantic tokens on :root
//   build/css/variables.light.css light semantic tokens on [data-theme='light']
//   build/css/variables.dark.css  dark semantic tokens on [data-theme='dark']
//   build/js/tokens.{js,d.ts}     names and values for both themes (docs, Tokens page)
//
// References stay live in the CSS (outputReferences), so derived values such as
// the accent scale and the radius steps remain var()/color-mix()/calc()
// expressions that follow a runtime override of their base variable.
import { mkdir, writeFile } from 'node:fs/promises'
import StyleDictionary from 'style-dictionary'

const PREFIX = 'ds'
const PRIMITIVES = 'tokens/src/primitives/**/*.json'

const cssFile = (destination, selector, filter) => ({
  destination,
  format: 'css/variables',
  filter,
  options: { selector, outputReferences: true },
})

const cssPlatform = (...files) => ({
  transformGroup: 'css',
  prefix: PREFIX,
  buildPath: 'tokens/build/css/',
  files,
})

const isSemanticToken = (token) => token.path[0] === 'color'

const light = new StyleDictionary({
  source: [PRIMITIVES, 'tokens/src/semantic/light.json'],
  // Expected: the scoped light file keeps only semantic tokens, whose
  // references point at primitives emitted by the :root file.
  log: { warnings: 'disabled' },
  platforms: {
    css: cssPlatform(
      cssFile('variables.css', ':root'),
      // The same light values, addressable on any element. This lets docs and
      // specimens render a light subtree inside a dark page (and vice versa).
      cssFile('variables.light.css', "[data-theme='light']", isSemanticToken),
    ),
    js: { transformGroup: 'js', prefix: PREFIX },
  },
})

const dark = new StyleDictionary({
  // Primitives are only included so references resolve; they are not emitted
  // again because the file filter keeps just tokens from the dark source.
  include: [PRIMITIVES],
  source: ['tokens/src/semantic/dark.json'],
  // Expected: dark references primitives that this run deliberately does not emit.
  log: { warnings: 'disabled' },
  platforms: {
    css: cssPlatform(
      cssFile(
        'variables.dark.css',
        "[data-theme='dark']",
        (token) => token.isSource,
      ),
    ),
    js: { transformGroup: 'js', prefix: PREFIX },
  },
})

await Promise.all([light.hasInitialized, dark.hasInitialized])
await Promise.all([light.buildPlatform('css'), dark.buildPlatform('css')])

// Same naming as the css/variables output (kebab-case path under the prefix).
// token.name is camelCased by the js transform group, so derive it from path.
const kebab = (segment) =>
  segment.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const cssVar = (token) => `--${[PREFIX, ...token.path.map(kebab)].join('-')}`

const entry = (token) => ({
  name: token.path.join('.'),
  path: token.path,
  cssVar: cssVar(token),
  value: String(token.$value),
  reference:
    token.original.$value !== token.$value
      ? String(token.original.$value)
      : null,
  type: token.$type ?? null,
  description: token.$description ?? null,
})

const lightTokens = (await light.getPlatformTokens('js')).allTokens
const darkTokens = (await dark.getPlatformTokens('js')).allTokens

const data = {
  primitives: lightTokens.filter((t) => !isSemanticToken(t)).map(entry),
  themes: {
    light: lightTokens.filter(isSemanticToken).map(entry),
    dark: darkTokens.filter((t) => t.isSource).map(entry),
  },
}

const header =
  '/**\n * Do not edit directly, this file was auto-generated.\n */\n'

const js = `${header}
// "value" is the resolved value (accent steps and radius steps keep their
// color-mix()/calc() form because they derive from a runtime base variable).
// "reference" is the source reference, e.g. "{palette.neutral.950}", or null.
// To draw a live swatch use \`var(\${cssVar})\`, which follows the active theme
// and any runtime override.
export const primitives = ${JSON.stringify(data.primitives, null, 2)}

export const themes = ${JSON.stringify(data.themes, null, 2)}

export const tokens = { primitives, themes }
`

const dts = `${header}
export interface DesignToken {
  /** Dotted path, e.g. "color.background". */
  name: string
  path: string[]
  /** CSS custom property, e.g. "--ds-color-background". */
  cssVar: string
  /** Resolved value. */
  value: string
  /** Source reference, e.g. "{palette.neutral.950}", or null for literals. */
  reference: string | null
  type: string | null
  description: string | null
}

export type ThemeName = 'light' | 'dark'

export const primitives: DesignToken[]
export const themes: Record<ThemeName, DesignToken[]>
export const tokens: {
  primitives: DesignToken[]
  themes: Record<ThemeName, DesignToken[]>
}
`

await mkdir('tokens/build/js', { recursive: true })
await Promise.all([
  writeFile('tokens/build/js/tokens.js', js),
  writeFile('tokens/build/js/tokens.d.ts', dts),
])
