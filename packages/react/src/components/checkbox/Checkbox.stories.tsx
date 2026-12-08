import * as React from 'react';

import { CORNER_OPTIONS, DENSITY_OPTIONS, UI_SCALE_OPTIONS } from '@nxds/core';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { expectFlatSides } from '../../stories/support/corner-test-utils';
import { expectInsideBorder } from '../../stories/support/story-height-test-utils';
import { Label } from '../label/label';

import { Checkbox } from './checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: {
    onCheckedChange: fn(),
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Checkbox selects one or more options, or toggles one setting. Its indeterminate state marks a partly selected group. Pair it with Label, or use ChoiceRow or ChoiceCard for richer option rows.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

// ============================================
// BASIC STORIES
// ============================================

export const WithLabel: Story = {
  tags: ['docs'],
  render: function WithLabelStory(args) {
    const termsId = React.useId();

    return (
      <div className="nx:flex nx:items-center nx:gap-2">
        <Checkbox {...args} id={termsId} />
        <Label htmlFor={termsId}>Accept terms and conditions</Label>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Accept terms and conditions',
    });
    const label = canvas.getByText('Accept terms and conditions');

    await expect(checkbox).not.toBeChecked();

    await userEvent.click(label);
    await expect(checkbox).toBeChecked();
  },
};

export const Checked: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Start checked with `defaultChecked`.',
      },
    },
  },
  args: {
    'aria-label': 'Checked option',
    defaultChecked: true,
  },
  // Verifies the check indicator (not the minus) is the one that paints when
  // checked — i.e. the group-data CSS that drives the dual indicator emits.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    await expect(checkbox).toHaveAttribute('data-state', 'checked');
    await expect(
      checkbox.querySelector('[data-slot="checkbox-check"]')
    ).toBeVisible();
    await expect(
      checkbox.querySelector('[data-slot="checkbox-minus"]')
    ).not.toBeVisible();
  },
};

export const Indeterminate: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Show a minus for a partly selected group with `checked="indeterminate"`.',
      },
    },
  },
  args: {
    'aria-label': 'Indeterminate option',
    checked: 'indeterminate',
  },
  // The mirror of Checked: the minus paints, the check does not.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    await expect(checkbox).toHaveAttribute('data-state', 'indeterminate');
    await expect(
      checkbox.querySelector('[data-slot="checkbox-minus"]')
    ).toBeVisible();
    await expect(
      checkbox.querySelector('[data-slot="checkbox-check"]')
    ).not.toBeVisible();
  },
};

export const Disabled: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Disable the checkbox so it cannot be toggled.',
      },
    },
  },
  args: {
    'aria-label': 'Disabled checkbox',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    await expect(checkbox).toBeDisabled();

    await expect(checkbox).toHaveClass('nx:disabled:border-border-disabled');
    await expect(getComputedStyle(checkbox).opacity).toBe('1');

    // Click should not toggle
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute('data-state', 'unchecked');
  },
};

export const InvalidStates: Story = {
  render: function InvalidStatesStory() {
    const uncheckedId = React.useId();
    const checkedId = React.useId();
    const indeterminateId = React.useId();
    const uncheckedErrorId = `${uncheckedId}-error`;
    const checkedErrorId = `${checkedId}-error`;
    const indeterminateErrorId = `${indeterminateId}-error`;

    return (
      <div className="nx:flex nx:flex-col nx:gap-4">
        <div className="nx:grid nx:gap-2">
          <div className="nx:flex nx:items-center nx:gap-2">
            <Checkbox
              id={uncheckedId}
              aria-invalid
              aria-describedby={uncheckedErrorId}
            />
            <Label htmlFor={uncheckedId}>Unchecked required option</Label>
          </div>
          <p
            id={uncheckedErrorId}
            className="nx:typography-body-default nx:text-error-subtle-foreground"
          >
            Choose this option before continuing.
          </p>
        </div>

        <div className="nx:grid nx:gap-2">
          <div className="nx:flex nx:items-center nx:gap-2">
            <Checkbox
              id={checkedId}
              defaultChecked
              aria-invalid
              aria-describedby={checkedErrorId}
            />
            <Label htmlFor={checkedId}>Checked invalid option</Label>
          </div>
          <p
            id={checkedErrorId}
            className="nx:typography-body-default nx:text-error-subtle-foreground"
          >
            Resolve the related error before continuing.
          </p>
        </div>

        <div className="nx:grid nx:gap-2">
          <div className="nx:flex nx:items-center nx:gap-2">
            <Checkbox
              id={indeterminateId}
              checked="indeterminate"
              aria-invalid
              aria-describedby={indeterminateErrorId}
            />
            <Label htmlFor={indeterminateId}>
              Indeterminate invalid option
            </Label>
          </div>
          <p
            id={indeterminateErrorId}
            className="nx:typography-body-default nx:text-error-subtle-foreground"
          >
            Review the partially selected options.
          </p>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const unchecked = canvas.getByRole('checkbox', {
      name: 'Unchecked required option',
    });
    const checked = canvas.getByRole('checkbox', {
      name: 'Checked invalid option',
    });
    const indeterminate = canvas.getByRole('checkbox', {
      name: 'Indeterminate invalid option',
    });
    const checkedError = canvas.getByText(
      'Resolve the related error before continuing.'
    );

    await expect(unchecked).not.toBeChecked();
    await expect(unchecked).toHaveAttribute('aria-invalid', 'true');
    await expect(unchecked).toHaveAccessibleDescription(
      'Choose this option before continuing.'
    );

    await expect(checked).toBeChecked();
    await expect(checked).toHaveAttribute('aria-invalid', 'true');
    await expect(checked).toHaveAttribute('aria-describedby', checkedError.id);
    await expect(checked).toHaveAccessibleDescription(
      'Resolve the related error before continuing.'
    );

    await expect(indeterminate).toHaveAttribute('data-state', 'indeterminate');
    await expect(indeterminate).toHaveAttribute('aria-invalid', 'true');
    await expect(indeterminate).toHaveAccessibleDescription(
      'Review the partially selected options.'
    );

    // The invalid pressed state can't be triggered deterministically in a play
    // fn, so assert the press token resolves to the -active shade (not the rest
    // shade) via the class contract — for both checked and indeterminate, since
    // the source swaps both.
    await expect(checked).toHaveClass(
      'nx:enabled:aria-invalid:data-[state=checked]:active:bg-error-background-active'
    );
    await expect(indeterminate).toHaveClass(
      'nx:enabled:aria-invalid:data-[state=indeterminate]:active:bg-error-background-active'
    );
  },
};

// ============================================
// INTERACTION TESTS
// ============================================

export const ClickInteraction: Story = {
  args: {
    'aria-label': 'Toggle checkbox',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    // Initially unchecked
    await expect(checkbox).toHaveAttribute('data-state', 'unchecked');

    // Click to check
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute('data-state', 'checked');
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);

    // Click to uncheck
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute('data-state', 'unchecked');
    await expect(args.onCheckedChange).toHaveBeenCalledWith(false);
  },
};

export const KeyboardInteraction: Story = {
  args: {
    'aria-label': 'Toggle checkbox',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    // Tab to focus
    await userEvent.tab();
    await expect(checkbox).toHaveFocus();

    // Space to check (checkboxes toggle on Space, not Enter)
    await userEvent.keyboard(' ');
    await expect(checkbox).toHaveAttribute('data-state', 'checked');
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);

    // Space to uncheck
    await userEvent.keyboard(' ');
    await expect(checkbox).toHaveAttribute('data-state', 'unchecked');
    await expect(args.onCheckedChange).toHaveBeenCalledWith(false);
  },
};

export const DisabledInteraction: Story = {
  args: {
    'aria-label': 'Disabled checkbox',
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    await expect(checkbox).toBeDisabled();

    // Click should not toggle
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute('data-state', 'unchecked');
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const WithDataAttributes: Story = {
  args: {
    'aria-label': 'Checkbox',
    defaultChecked: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    await expect(checkbox).toHaveAttribute('data-slot', 'checkbox');
    await expect(checkbox).toHaveAttribute('data-state', 'checked');

    // Indicator renders (and carries its slot) when checked
    const indicator = checkbox.querySelector(
      '[data-slot="checkbox-indicator"]'
    );
    await expect(indicator).toBeInTheDocument();
    await expect(indicator).toHaveAttribute('data-slot', 'checkbox-indicator');

    const check = checkbox.querySelector('[data-slot="checkbox-check"]');
    await expect(check).toBeVisible();
    await expect(check).toHaveAttribute('aria-hidden', 'true');
  },
};

const DENSITIES = DENSITY_OPTIONS.map((option) => option.value);
const CORNERS = CORNER_OPTIONS.map((option) => option.value);
const UI_SCALES = UI_SCALE_OPTIONS.map((option) => option.value);
const STROKES = ['fine', 'normal', 'strong'] as const;

export const SizeAtEveryDensity: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {DENSITIES.map((density) => (
        <div
          key={density}
          data-density={density}
          data-testid={`row-${density}`}
        >
          <Checkbox defaultChecked aria-label={`Checked, ${density}`} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const width = (element: Element) => element.getBoundingClientRect().width;
    const reference = width(
      within(canvas.getByTestId('row-default')).getByRole('checkbox')
    );
    for (const density of DENSITIES) {
      const control = within(canvas.getByTestId(`row-${density}`)).getByRole(
        'checkbox'
      );
      // The control keeps its Default size at every density.
      await expect(width(control)).toBe(reference);
      // The mark stays inside the border.
      await expectInsideBorder(
        control.querySelector('[data-slot="checkbox-check"]')!,
        control
      );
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
            >
              <Checkbox aria-label={`Corners ${corners}, ${scale}`} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = (scale: string, corners: string) =>
      within(canvas.getByTestId(`cell-${scale}-${corners}`)).getByRole(
        'checkbox'
      );
    for (const scale of UI_SCALES) {
      for (const corners of CORNERS) {
        // A box with no flat side is a circle, which reads as a radio.
        await expectFlatSides(
          control(scale, corners),
          `${scale}, corners ${corners}`
        );
      }
    }
    // The largest mode still rounds the box.
    await expect(
      parseFloat(getComputedStyle(control('default', '16')).borderTopLeftRadius)
    ).toBeGreaterThan(0);
  },
};

export const MarkAtEveryStroke: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {STROKES.map((stroke) => (
        <div
          key={stroke}
          data-borderwidth={stroke}
          data-testid={`row-${stroke}`}
          className="nx:flex nx:items-center nx:gap-3"
        >
          <Checkbox defaultChecked aria-label={`Checked, ${stroke}`} />
          <Checkbox
            defaultChecked="indeterminate"
            aria-label={`Partly checked, ${stroke}`}
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const stroke of STROKES) {
      const controls = within(canvas.getByTestId(`row-${stroke}`)).getAllByRole(
        'checkbox'
      );
      // The check and the minus stay inside the border at every stroke.
      for (const control of controls) {
        await expectInsideBorder(
          control.querySelector('[data-slot="checkbox-check"]')!,
          control
        );
        await expectInsideBorder(
          control.querySelector('[data-slot="checkbox-minus"]')!,
          control
        );
        // Each mark draws the line for the box less its two borders.
        const box = getComputedStyle(control);
        const markSize =
          parseFloat(box.width) -
          2 * parseFloat(box.getPropertyValue('--nx-borderwidth-default'));
        for (const mark of control.querySelectorAll('svg')) {
          const style = getComputedStyle(mark);
          const base = parseFloat(
            style.getPropertyValue('--nx-icon-stroke-base')
          );
          const ratio = parseFloat(
            style.getPropertyValue('--nx-icon-stroke-ratio')
          );
          await expect(parseFloat(style.strokeWidth)).toBeCloseTo(
            base + markSize * ratio
          );
        }
      }
    }
  },
};

export const TargetArea: Story = {
  render: () => <Checkbox aria-label="Accept terms" />,
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByRole('checkbox');
    const box = control.getBoundingClientRect();
    const middle = box.top + box.height / 2;
    // A press 3px outside the 16px box still lands on its 24px target.
    await expect(document.elementFromPoint(box.left - 3, middle)).toBe(control);
    await expect(document.elementFromPoint(box.right + 3, middle)).toBe(
      control
    );
  },
};

// ============================================
// ALL VARIANTS GRID
// ============================================

export const AllVariants: Story = {
  // Named function + useId keeps the repeated id/htmlFor pairs unique within
  // this showcase.
  render: function AllVariantsShowcase() {
    const uid = React.useId();
    const termsDescriptionId = `${uid}-terms-description`;

    return (
      <div className="nx:flex nx:flex-col nx:gap-8">
        <div>
          <h3 className="nx:text-foreground nx:mb-4 nx:typography-label-default">
            States
          </h3>
          <div className="nx:flex nx:items-center nx:gap-6">
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox aria-label="Unchecked" />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Unchecked
              </span>
            </div>
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox defaultChecked aria-label="Checked" />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Checked
              </span>
            </div>
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox checked="indeterminate" aria-label="Indeterminate" />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Indeterminate
              </span>
            </div>
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox disabled aria-label="Disabled unchecked" />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Disabled
              </span>
            </div>
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox disabled defaultChecked aria-label="Disabled checked" />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Disabled Checked
              </span>
            </div>
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox
                disabled
                checked="indeterminate"
                aria-label="Disabled indeterminate"
              />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Disabled Mixed
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="nx:text-foreground nx:mb-4 nx:typography-label-default">
            Validation
          </h3>
          <div className="nx:flex nx:items-center nx:gap-6">
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox aria-invalid aria-label="Unchecked invalid" />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Invalid
              </span>
            </div>
            <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
              <Checkbox
                defaultChecked
                aria-invalid
                aria-label="Checked invalid"
              />
              <span className="nx:typography-label-small nx:text-muted-foreground">
                Invalid Checked
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="nx:text-foreground nx:mb-4 nx:typography-label-default">
            With Labels
          </h3>
          <div className="nx:flex nx:flex-col nx:gap-4">
            <div className="nx:flex nx:items-center nx:gap-2">
              <Checkbox id={`${uid}-newsletter`} defaultChecked />
              <Label htmlFor={`${uid}-newsletter`}>
                Subscribe to newsletter
              </Label>
            </div>
            <div className="nx:flex nx:items-start nx:gap-2">
              <Checkbox
                id={`${uid}-terms`}
                aria-describedby={termsDescriptionId}
                className="nx:mt-0.5"
              />
              <div className="nx:grid nx:gap-1.5">
                <Label htmlFor={`${uid}-terms`}>
                  Accept terms and conditions
                </Label>
                <p
                  id={termsDescriptionId}
                  className="nx:typography-body-default nx:text-muted-foreground"
                >
                  You agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: 'padded',
  },
};

// ============================================
// A11Y is tested automatically on ALL stories
// via addon-a11y with test: 'error'
// ============================================
