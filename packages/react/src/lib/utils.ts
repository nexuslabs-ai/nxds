import { type ClassValue, clsx } from 'clsx';
import {
  type DefaultClassGroupIds,
  type DefaultThemeGroupIds,
  extendTailwindMerge,
} from 'tailwind-merge';

/**
 * Custom `@theme` scale values nxds adds to built-in tailwind-merge
 * namespaces. Hand-mirrors the keys in `src/index.css`.
 */
export const NXDS_THEME_SCALES = {
  radius: ['base'],
} satisfies Partial<Record<DefaultThemeGroupIds, string[]>>;

/**
 * nxds class names tailwind-merge does not know, keyed by the class group
 * each one extends, so a conflicting pair collapses to last-wins in `cn()`.
 */
export const NXDS_CLASS_GROUPS = {
  size: ['size-icon-glyph-default'],
  // Strokes the icons inside, so the element's own `stroke-*` must not drop it.
  'icon-stroke': ['icon-stroke'],
  // Lets a flex or scroll child shrink, so a later `h-*` or `size-*` keeps it.
  'min-h-0': ['min-h-0', 'min-h-[0px]'],
  'border-w': ['border-default'],
  typography: ['typography-label-default'],
} satisfies Partial<
  Record<
    DefaultClassGroupIds | 'typography' | 'icon-stroke' | 'min-h-0',
    string[]
  >
>;

type NxdsClassGroupId = keyof typeof NXDS_CLASS_GROUPS;

/**
 * The atomic class groups a `typography-*` composite overwrites. Every CSS
 * property the composites declare must map to a group listed here.
 */
export const TYPOGRAPHY_CONFLICTS = [
  'font-family',
  'font-size',
  'font-weight',
  'leading',
  'tracking',
] satisfies DefaultClassGroupIds[];

/** Tailwind-merge configured with `nx:` prefix and nxds custom utility groups. */
const twMerge = extendTailwindMerge<NxdsClassGroupId>({
  prefix: 'nx',
  extend: {
    theme: NXDS_THEME_SCALES,
    classGroups: NXDS_CLASS_GROUPS,
    conflictingClassGroups: {
      typography: TYPOGRAPHY_CONFLICTS,
      // A control sets `h-fit min-h-N`, so a caller's `h-*` or `size-*` must
      // drop the min-height too, or the control stays N tall.
      h: ['min-h'],
      size: ['min-h'],
      'min-h': ['min-h-0'],
      'min-h-0': ['min-h'],
    },
  },
});

/**
 * Combines class names using clsx and tailwind-merge
 * Supports nx: prefixed Tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
