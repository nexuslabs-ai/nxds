import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react/jsx-dev-runtime',
      '@storybook/addon-a11y/preview',
      '@storybook/react-vite',
    ],
  },
  test: {
    // Use projects feature (Vitest 4)
    projects: [
      // The `cn` merge and ESLint rules. One glob per non-story row of
      // testing.md § Scope; the stories row belongs to the `storybook` project.
      {
        extends: true,
        test: {
          name: 'unit',
          include: [
            'packages/react/src/lib/utils.test.ts',
            'packages/eslint-plugin/__tests__/*.test.js',
          ],
        },
      },
      // Story tests - real browser via Playwright
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.resolve(__dirname, 'packages/react/.storybook'),
            // Auto-start Storybook in watch mode for debugging links
            storybookScript: 'pnpm storybook --no-open',
          }),
        ],
        root: path.resolve(__dirname, 'packages/react'),
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: [
            path.resolve(
              __dirname,
              'packages/react/.storybook/vitest.setup.ts'
            ),
          ],
        },
      },
    ],

    // Reporter configuration
    reporters: ['default'],

    // Timeout
    testTimeout: 10000,

    // Fail loudly if a project collects zero tests. A 0-collection in the
    // storybook project was silently green for months (root/path mismatch);
    // both projects now collect (unit + storybook), so a future 0 is a real bug.
    passWithNoTests: false,
  },
});
