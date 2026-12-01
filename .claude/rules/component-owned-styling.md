# Component-Owned Styling

A component's appearance and behaviour live in its own file. The theme
(`packages/react/src/index.css`) supplies the vocabulary — tokens and
utilities — and never targets a component.

## What the Theme May Define

- **Tokens** — `@theme` variables, which Tailwind emits as `--nx-*`.
- **Utilities** — `@utility` definitions, named for what they do, not who uses
  them (`typography-label-default`, not `button-label`). State lives in the
  component's class (`nx:disabled:bg-primary-disabled`), not inside the
  utility.

Everything the theme emits is an `nx:` utility or an `--nx-*` variable. That is
what lets nxds sit inside any app without restyling it.

## What the Theme Must Not Define

- Selectors that name a component: `[data-slot=…]`, `[data-variant=…]`,
  `[data-size=…]`, or a component's structural hooks.
- Selectors that match class names: `[class~='nx:…']`, `[class*=…]`.
- State or pseudo-class rules for specific elements: `input:autofill`,
  `:has([data-slot=…])`.
- Element or universal rules: `*`, `html`, `body`, `button`, `code`. They reach
  the host app's elements too.
- Tailwind's Preflight. The host brings its own reset; nxds needs only
  `box-sizing: border-box` from it.
- Unprefixed variables: `--color-*`, `--spacing-*`. A host may declare the same
  names.
- Unprefixed keyframe names. Name nxds keyframes `nx-*`.

Components must not work around this either: no arbitrary-property class that a
consumer or another file has to set, and no component `.css` file that
re-introduces slot selectors. A value that has to cross files is a utility.

A component that renders a native element neutralizes that element's browser
defaults in its own classes, because no reset is guaranteed: `nx:m-0` on
`<p>` / `<h*>`, `nx:list-none nx:m-0 nx:p-0` on `<ul>` / `<ol>`, a background,
border, padding and colour on `<button>` (`nx:text-inherit` where it should
match its parent), and `nx:no-underline` plus a colour on `<a>`. Storybook
loads no Preflight, so a missing reset shows in the stories.

## Enforcement

Review: reject any `data-slot`, `data-variant` or `class~=` selector, and any
element or unprefixed rule, in `packages/react/src/index.css`. Separately,
`registers every custom utility` in `packages/react/src/lib/utils.test.ts` fails
when a new `@utility` is not registered with `cn()`.
