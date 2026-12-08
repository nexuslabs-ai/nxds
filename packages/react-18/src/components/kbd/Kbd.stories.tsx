import { CORNER_OPTIONS, DENSITY_OPTIONS, UI_SCALE_OPTIONS } from '@nxds/core';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/ssr';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { expectFlatSides } from '../../stories/support/corner-test-utils';
import { expectTextFits } from '../../stories/support/story-height-test-utils';

import { Kbd, KbdGroup } from './kbd';

const meta: Meta<typeof Kbd> = {
  title: 'Components/Kbd',
  component: Kbd,
  parameters: {
    docs: {
      description: {
        component:
          'Kbd shows a keyboard key, such as `Esc` or `⌘`. Use it to document shortcuts. For a key combination, wrap several Kbd elements in KbdGroup.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Kbd>;

// A single keycap next to a two-key chord composed with KbdGroup.
export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-4">
      <Kbd>⌘</Kbd>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </div>
  ),
};

// Single modifier keys render as square-ish caps (min-width floor); wider
// labels grow to fit.
export const SingleKeys: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Show single keys as caps that widen to fit longer labels.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Kbd>⌘</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>⌥</Kbd>
      <Kbd>⌃</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
    </div>
  ),
};

// Existing child composition supports chords that use a literal separator.
export const SeparatedChord: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Put a literal `+` between keys inside a KbdGroup.',
      },
    },
  },
  render: () => (
    <KbdGroup className="nx:gap-2">
      <Kbd>⌘</Kbd>
      <span className="nx:text-muted-foreground">+</span>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
};

// SVG children inherit the keycap icon sizing hook.
export const WithIcon: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Place an icon inside a key cap, sized to match the text.',
      },
    },
  },
  render: () => (
    <Kbd>
      <MagnifyingGlassIcon aria-hidden />K
    </Kbd>
  ),
};

// Both structural parts carry a data-slot hook for styling and inspection.
export const WithDataAttributes: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector<HTMLElement>(
      '[data-slot="kbd-group"]'
    );
    await expect(group).toBeInTheDocument();
    await expect(group?.tagName).toBe('KBD');
    await expect(group).not.toHaveAttribute('role');
    await expect(group).not.toHaveAttribute('tabindex');

    const keycaps = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('[data-slot="kbd"]')
    );
    await expect(keycaps).toHaveLength(2);

    const [commandKey, letterKey] = keycaps;
    await expect(commandKey?.tagName).toBe('KBD');
    await expect(commandKey?.textContent).toBe('⌘');
    await expect(commandKey).not.toHaveAttribute('role');
    await expect(commandKey).not.toHaveAttribute('tabindex');

    await expect(letterKey?.tagName).toBe('KBD');
    await expect(letterKey?.textContent).toBe('K');
    await expect(letterKey).not.toHaveAttribute('role');
    await expect(letterKey).not.toHaveAttribute('tabindex');
  },
};

const DENSITIES = DENSITY_OPTIONS.map((option) => option.value);
const CORNERS = CORNER_OPTIONS.map((option) => option.value);
const UI_SCALES = UI_SCALE_OPTIONS.map((option) => option.value);

export const TextFitsAtEveryDensity: Story = {
  // Text is tallest at the Larger UI scale, so it fits at every smaller one.
  globals: { uiScale: 'larger' },
  render: () => (
    <div className="nx:flex nx:flex-col nx:items-start nx:gap-3">
      {DENSITIES.map((density) => (
        <div
          key={density}
          data-density={density}
          data-testid={`row-${density}`}
        >
          <Kbd>Ctrl</Kbd>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const density of DENSITIES) {
      const element = within(canvas.getByTestId(`row-${density}`)).getByText(
        'Ctrl'
      );
      // The key label fits inside the border at every density.
      await expectTextFits(element);
    }
  },
};

export const CornersAtEveryMode: Story = {
  // The cells set their own scale, so the page stays at Default.
  globals: { uiScale: 'default' },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {UI_SCALES.map((scale) => (
        <div key={scale} className="nx:flex nx:gap-3">
          {CORNERS.map((corners) => (
            <div
              key={corners}
              data-ui-scale={scale}
              data-radius={corners}
              data-testid={`cell-${scale}-${corners}`}
              className="nx:flex nx:gap-1"
            >
              <Kbd>K</Kbd>
              <Kbd>Ctrl</Kbd>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const key = (scale: string, corners: string, text: string) =>
      within(canvas.getByTestId(`cell-${scale}-${corners}`)).getByText(text);
    for (const scale of UI_SCALES) {
      for (const corners of CORNERS) {
        for (const text of ['K', 'Ctrl']) {
          await expectFlatSides(
            key(scale, corners, text),
            `${text}, ${scale}, corners ${corners}`
          );
        }
      }
    }
    // The largest mode still rounds the key.
    await expect(
      parseFloat(
        getComputedStyle(key('default', '16', 'K')).borderTopLeftRadius
      )
    ).toBeGreaterThan(0);
  },
};

// ============================================
// ALL VARIANTS GRID
// ============================================

// The full anatomy: single modifier caps, wider labelled keys, and multi-key
// chords grouped with KbdGroup. Reused by the per-base variant generator.
export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <div className="nx:flex nx:items-center nx:gap-2">
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
        <Kbd>↵</Kbd>
      </div>
      <div className="nx:flex nx:items-center nx:gap-2">
        <Kbd>Esc</Kbd>
        <Kbd>Tab</Kbd>
        <Kbd>Enter</Kbd>
        <Kbd>Space</Kbd>
      </div>
      <div className="nx:flex nx:items-center nx:gap-4">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>P</Kbd>
        </KbdGroup>
      </div>
    </div>
  ),
};
