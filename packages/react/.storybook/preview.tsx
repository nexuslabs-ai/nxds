import type { Decorator, Preview } from '@storybook/react-vite';

import './preview.css';

// Our stories sit in the middle of a full-height canvas. The wiring an app
// gets leaves layout to the app.
const CenteredCanvas: Decorator = (Story, context) => (
  <div
    className={`nx:flex nx:items-center nx:justify-center ${context.viewMode === 'docs' ? 'nx:py-12' : 'nx:min-h-svh'}`}
  >
    <Story />
  </div>
);

const preview: Preview = {
  // Enable autodocs for all stories globally
  tags: ['autodocs'],
  parameters: {
    options: {
      storySort: {
        order: ['Components', 'Tests'],
      },
    },
    // Enable Table of Contents for docs pages
    docs: {
      toc: {
        headingSelector: 'h2, h3',
        title: 'On this page',
      },
    },
    // A11y violations fail tests.
    a11y: { test: 'error' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Use fullscreen layout so the centered canvas fills the whole canvas
    layout: 'fullscreen',
    viewport: {
      options: {
        mobile: {
          name: 'Mobile',
          styles: { width: '375px', height: '667px' },
        },
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '1024px' },
        },
        desktop: {
          name: 'Desktop',
          styles: { width: '1280px', height: '800px' },
        },
      },
    },
  },
  decorators: [CenteredCanvas],
};

export default preview;
