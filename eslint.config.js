import js from '@eslint/js';
import eslintCommentsPlugin from '@eslint-community/eslint-plugin-eslint-comments';
import { nxdsComponentConfig } from '@nxds/eslint-plugin/config';
import { nxdsTailwindClassesConfig } from '@nxds/eslint-plugin/tailwind';
import prettierConfig from 'eslint-config-prettier';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import path from 'node:path';
import tseslint from 'typescript-eslint';

function repoPath(relativePath) {
  return path.join(import.meta.dirname, relativePath);
}

const radiusBaseConsumer = String.raw`/rounded(?:-[a-z]{1,2})?-base\b|radius-base/`;
const radiusBaseMessage =
  'Only Button consumes --nx-radius-base (rounded-base). Use another radius token.';

export default tseslint.config(
  // Global ignores
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      // Next.js auto-generates next-env.d.ts (with triple-slash refs); not ours to lint.
      '**/next-env.d.ts',
      '**/.turbo/**',
      '**/coverage/**',
      '**/generated/**',
      '**/__generated__/**',
      '**/*.generated.ts',
      '**/storybook-static/**',
      '**/build/**',
      '**/out/**',
      '**/.wrangler/**',
      // Untracked git worktree copies (full-repo clones) under .claude — never lint them.
      '**/.claude/worktrees/**',
    ],
  },

  // Base JS recommended rules
  js.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,

  // Every eslint-disable says why, after `--`.
  {
    plugins: {
      '@eslint-community/eslint-comments': eslintCommentsPlugin,
    },
    rules: {
      '@eslint-community/eslint-comments/require-description': 'error',
    },
  },

  // React configuration
  {
    files: ['**/*.{jsx,tsx}'],
    plugins: {
      react: reactPlugin,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...reactPlugin.configs['jsx-runtime'].rules,
      'react/prop-types': 'off', // Not needed with TypeScript
      'react/react-in-jsx-scope': 'off', // Not needed with React 17+
      'react/display-name': 'off',
      'react/no-unescaped-entities': 'warn',
    },
  },

  // React Hooks rules
  {
    files: ['**/*.{jsx,tsx}'],
    plugins: {
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },

  // Accessibility rules (jsx-a11y)
  {
    files: ['**/*.{jsx,tsx}'],
    plugins: {
      'jsx-a11y': jsxA11yPlugin,
    },
    rules: {
      ...jsxA11yPlugin.configs.recommended.rules,
      // Customize as needed for design system components
      'jsx-a11y/anchor-is-valid': 'warn',
      'jsx-a11y/click-events-have-key-events': 'warn',
      'jsx-a11y/no-static-element-interactions': 'warn',
    },
  },
  // Import sorting
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // React first
            ['^react', '^react-dom'],
            // External packages
            ['^@?\\w'],
            // Internal packages (@/)
            ['^@/'],
            // Parent imports
            ['^\\.\\.'],
            // Sibling imports
            ['^\\./'],
            // Style imports
            ['^.+\\.css$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
    },
  },

  // TypeScript files configuration
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // TypeScript specific
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      // `allow-as-parameter` (not `never`): a token-driven design system must
      // cast object literals carrying CSS custom properties (`--nx-*` keys)
      // to React.CSSProperties at the JSX-attribute / call-argument site —
      // those keys can't be typed otherwise. Standalone `const x = {} as T`
      // drift is still flagged.
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { objectLiteralTypeAssertions: 'allow-as-parameter' },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-import-type-side-effects': 'error',

      // General best practices
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      curly: ['error', 'all'],
      'no-else-return': 'error',
    },
  },

  // JavaScript files configuration
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },

  // CLI scripts - allow console.log for user output
  {
    files: ['**/scripts/**/*.{js,mjs,ts}'],
    rules: {
      'no-console': 'off',
    },
  },

  // UI components: an empty interface extending ComponentProps is the documented props pattern
  {
    files: ['packages/react/src/components/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
    },
  },

  // nxds: enforce documented component rules as lint — nx: class conventions
  // (ported from the former lint-nx-prefix Claude hook), composition over
  // render props, and handler extraction. Scoped to the React package.
  // Hand-written stories are linted too; any `__generated__` output stays
  // excluded via the global ignore.
  {
    files: ['packages/react/src/**/*.{ts,tsx}'],
    ...nxdsComponentConfig(),
  },
  // The docs read defaults from code and examples from docs stories, so the
  // published source carries no `@default` or `@example` copies of them.
  {
    files: ['packages/react/src/**/*.{ts,tsx}'],
    rules: { '@nxds/no-jsdoc-data-tags': 'error' },
  },

  // `nxds-cli` copies a component's stories into an app, so they hold only
  // what passes there. The rest goes in `*.test.stories.*`.
  {
    files: [
      'packages/react/src/components/*/*.stories.tsx',
      'packages/react/src/**/*.story-*.{ts,tsx}',
    ],
    ignores: [
      '**/*.test.stories.tsx',
      'packages/react/src/components/appearance/**',
    ],
    rules: { '@nxds/shippable-story': 'error' },
  },
  nxdsTailwindClassesConfig({
    files: ['packages/react/src/**/*.{ts,tsx}'],
    entryPoint: repoPath('packages/react/.storybook/preview.css'),
  }),

  // Button consumes --nx-radius-base. The exemption lives here, so copied
  // source carries no disable for a rule apps don't have.
  {
    files: ['packages/react/src/components/**/*.{ts,tsx}'],
    ignores: [
      'packages/react/src/components/button/button-variants.ts',
      '**/*.stories.tsx',
      '**/*.test.{ts,tsx}',
    ],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: `Literal[value=${radiusBaseConsumer}]`,
          message: radiusBaseMessage,
        },
        {
          selector: `TemplateElement[value.raw=${radiusBaseConsumer}]`,
          message: radiusBaseMessage,
        },
      ],
    },
  },

  // Tests and stories assert known fixture invariants (queried elements, seeded
  // array indices), so non-null assertions are idiomatic there. Keep the rule
  // on production source only.
  {
    files: ['**/*.test.{ts,tsx}', '**/*.stories.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },

  // Disable rules that conflict with Prettier
  prettierConfig
);
