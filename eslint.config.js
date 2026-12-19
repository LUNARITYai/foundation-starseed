// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook'

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettier from 'eslint-config-prettier/flat'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'storybook-static', 'tokens/build', '.claude']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      // Components deliberately export their CVA variants function next to
      // the component. allowExportNames takes exact names (no globs), so list
      // each variants function here when adding a component; any other
      // non-component export still triggers the rule.
      'react-refresh/only-export-components': [
        'error',
        {
          allowExportNames: [
            'spinnerVariants',
            'alertVariants',
            'avatarVariants',
            'badgeVariants',
            'buttonVariants',
            'containerVariants',
            'getPaginationRange',
            'headingVariants',
            'progressVariants',
            'sheetVariants',
            'sidebarItemVariants',
            'useSidebar',
            'stackVariants',
            'toggleGroupItemVariants',
            'textVariants',
          ],
          allowConstantExport: true,
        },
      ],
    },
  },
  {
    // Docs entries are data modules (`export default defineDoc({...})`), loaded
    // through import.meta.glob. They are not component modules, so the Fast
    // Refresh rule does not apply to them.
    files: ['src/showcase/docs/*.docs.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  ...storybook.configs['flat/recommended'],
  prettier,
])
