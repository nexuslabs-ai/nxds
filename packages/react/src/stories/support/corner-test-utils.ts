import { expect } from 'storybook/test';

/** Checks `element`'s four corner radii, top-left first, then clockwise. */
export async function expectCorners(
  element: Element,
  expected: readonly string[]
): Promise<void> {
  const style = getComputedStyle(element);
  await expect([
    style.borderTopLeftRadius,
    style.borderTopRightRadius,
    style.borderBottomRightRadius,
    style.borderBottomLeftRadius,
  ]).toEqual(expected);
}

/**
 * Checks that no corner radius of `element` reaches half its shorter side, so
 * each side keeps a flat part. `label` names the case in the failure message.
 */
export async function expectFlatSides(
  element: Element,
  label?: string
): Promise<void> {
  const { width, height } = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const radii = [
    style.borderTopLeftRadius,
    style.borderTopRightRadius,
    style.borderBottomRightRadius,
    style.borderBottomLeftRadius,
  ].map(parseFloat);
  await expect(Math.max(...radii), label).toBeLessThan(
    Math.min(width, height) / 2
  );
}
