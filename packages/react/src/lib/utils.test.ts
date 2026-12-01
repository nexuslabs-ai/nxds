import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  cn,
  NXDS_CLASS_GROUPS,
  NXDS_THEME_SCALES,
  TYPOGRAPHY_CONFLICTS,
} from './utils';

/** The stylesheet that defines every nxds token and custom utility. */
const CSS = fs.readFileSync(
  path.resolve(process.cwd(), 'packages/react/src/index.css'),
  'utf8'
);

/**
 * Namespaces where an nxds `@theme` key reaches `cn()` through a built-in
 * tailwind-merge group. Each sentinel is a literal member of that group, so a
 * registered token collapses against it and an unregistered one does not.
 */
const THEME_NAMESPACES = [
  {
    cssKey: 'radius',
    utility: 'rounded',
    sentinel: 'nx:rounded-none',
    registered: NXDS_THEME_SCALES.radius,
  },
  {
    cssKey: 'border-width',
    utility: 'border',
    sentinel: 'nx:border-2',
    registered: NXDS_CLASS_GROUPS['border-w'].map((name) =>
      name.slice('border-'.length)
    ),
  },
];

/** CSS property a `typography-*` composite can declare, mapped to its owning class group. */
const TYPOGRAPHY_PROPERTY_GROUPS = {
  'font-family': 'font-family',
  'font-size': 'font-size',
  'font-weight': 'font-weight',
  'line-height': 'leading',
  'letter-spacing': 'tracking',
};

function themeTokens(cssKey: string) {
  return [...CSS.matchAll(new RegExp(`^\\s+--${cssKey}-([a-z0-9-]+):`, 'gm'))]
    .map(([, token]) => token)
    .filter((token): token is string => token !== undefined);
}

describe('cn', () => {
  it('lets a later height or size replace a control min-height', () => {
    expect(cn('nx:h-fit nx:min-h-10', 'nx:h-8')).toBe('nx:h-8');
    expect(cn('nx:h-fit nx:min-h-10', 'nx:size-8')).toBe('nx:size-8');
    expect(cn('nx:h-8', 'nx:min-h-0')).toBe('nx:h-8 nx:min-h-0');
  });

  it('keeps min-h-0 under a later height or size', () => {
    expect(cn('nx:min-h-0', 'nx:h-full')).toBe('nx:min-h-0 nx:h-full');
    expect(cn('nx:min-h-0', 'nx:size-8')).toBe('nx:min-h-0 nx:size-8');
    expect(cn('nx:h-fit nx:min-h-10', 'nx:min-h-0')).toBe(
      'nx:h-fit nx:min-h-0'
    );
    expect(cn('nx:min-h-0', 'nx:min-h-10')).toBe('nx:min-h-10');
    expect(cn('nx:min-h-[0px]', 'nx:h-8')).toBe('nx:min-h-[0px] nx:h-8');
    expect(cn('nx:h-fit nx:min-h-10', 'nx:min-h-[0px]')).toBe(
      'nx:h-fit nx:min-h-[0px]'
    );
  });

  it('merges the custom base radius in both orders', () => {
    expect(cn('nx:rounded-base', 'nx:rounded-md')).toBe('nx:rounded-md');
    expect(cn('nx:rounded-md', 'nx:rounded-base')).toBe('nx:rounded-base');
  });

  it.each([
    [
      'icon size',
      'nx:size-4 nx:size-icon-glyph-default',
      'nx:size-icon-glyph-default',
    ],
    ['border width', 'nx:border-2 nx:border-default', 'nx:border-default'],
  ])('uses last-wins merging for the %s group', (_group, input, expected) => {
    expect(cn(input)).toBe(expected);
  });

  it("keeps the icon stroke beside the element's own stroke utilities", () => {
    expect(cn('nx:icon-stroke', 'nx:stroke-2 nx:stroke-current')).toBe(
      'nx:icon-stroke nx:stroke-2 nx:stroke-current'
    );
    expect(cn('nx:icon-stroke', 'nx:icon-stroke')).toBe('nx:icon-stroke');
  });

  /* eslint-disable @nxds/nx-class-conventions -- the raw atomics are the
     subject under test: they are what the composite has to displace. */
  it.each([
    ['font-family', 'nx:font-mono'],
    ['font-size', 'nx:text-lg'],
    ['font-weight', 'nx:font-bold'],
    ['leading', 'nx:leading-none'],
    ['tracking', 'nx:tracking-wide'],
  ])('lets a typography composite displace the %s atomic', (_group, atomic) => {
    expect(cn(atomic, 'nx:typography-label-default')).toBe(
      'nx:typography-label-default'
    );
  });
  /* eslint-enable @nxds/nx-class-conventions -- end of the raw-atomics block */

  it('conflicts with exactly the groups the typography composites declare', () => {
    const declared = new Set(
      [...CSS.matchAll(/@utility typography-[a-z0-9-]+ \{([^}]*)\}/g)].flatMap(
        ([, block]) =>
          [...(block ?? '').matchAll(/^\s*([a-z-]+):/gm)].map(
            ([, property]) => property
          )
      )
    );

    expect([...declared].sort()).toEqual(
      Object.keys(TYPOGRAPHY_PROPERTY_GROUPS).sort()
    );
    expect([...TYPOGRAPHY_CONFLICTS].sort()).toEqual(
      [...new Set(Object.values(TYPOGRAPHY_PROPERTY_GROUPS))].sort()
    );
  });

  it('registers every custom utility', () => {
    const utilities = [...CSS.matchAll(/^@utility ([a-z0-9-]+) \{/gm)]
      .map(([, utility]) => utility)
      .filter((utility): utility is string => utility !== undefined);
    const registered = Object.values(NXDS_CLASS_GROUPS).flat();

    expect(utilities.length).toBeGreaterThan(0);
    expect(
      utilities.filter((utility) => !registered.includes(utility))
    ).toEqual([]);
  });

  it.each(THEME_NAMESPACES)(
    'merges every $cssKey theme token as $utility',
    ({ cssKey, utility, sentinel }) => {
      for (const token of themeTokens(cssKey)) {
        expect(cn(`nx:${utility}-${token}`, sentinel)).toBe(sentinel);
      }
    }
  );

  it.each(THEME_NAMESPACES)(
    'finds every registered $utility $cssKey token in the stylesheet',
    ({ cssKey, registered }) => {
      expect(themeTokens(cssKey)).toEqual(
        expect.arrayContaining([...registered])
      );
    }
  );
});
