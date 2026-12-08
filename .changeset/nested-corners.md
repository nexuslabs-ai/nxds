---
'@nxds/core': minor
'@nxds/tailwind': minor
'@nxds/react': minor
'@nxds/vue': minor
'@nxds/claude-design': minor
'@nxds/eslint-plugin': minor
---

Items close to a rounded container share its corner. The corners that touch the container's corners are the container's radius minus its border and padding. The other corners are half the container's radius. No corner is less than half the radius, and all round to whole pixels.

- Tabs triggers, menu, context menu, menubar and select items, command items, multi-select and combobox lists, navigation menu links, input-group buttons, slider ranges, the filter builder's option list, attachment media, floating sidebar items and Toolbar tools now follow their container. The menus, Select and Toolbar also round the first and last item of a group at an edge of the list or bar.
- Checkbox, Kbd and the MultiSelect option box use half of the `sm` radius in every corner mode, so they keep a box shape in the large modes. In mode 4, their radius goes from 3px to 2px.
- New utilities: a container declares its corner with `nest-outer-*` (or `nest-outer-none`), `nest-border-*` (or `nest-border-none`) and `nest-padding-*`. Its items use `rounded-nest`, `rounded-nest-corner` and `rounded-{s,e,t,b}-nest-corner`. A list whose items can sit inside groups uses `nest-edges-y` (vertical) or `nest-edges-x` (horizontal), and its items use `rounded-nest-edges`. `rounded-half-*` is half a radius step, for a small box of a fixed size or a part inside an item. `rounded-half-nest` is half the minimum, for a part inside an item. `cn()` merges them all.
- Toolbar: the default bar declares `nest-outer-lg nest-border-default nest-padding-0.5`, and the floating bar `nest-outer-2xl nest-border-default nest-padding-2`. If you change a toolbar's border or padding, set the matching `nest-border-*` and `nest-padding-*` too.
- DropdownMenu, ContextMenu and Menubar render their submenus through a portal, like their menus.
- A Slider with `inverted` rounds the range at its min end.
- Claude Design: nested corners on the canvas match the page, also for items inside a group.
- The utilities use CSS `round()`, which is Baseline widely available from 17 November 2026.
- `nx-class-conventions` reports a class string where `p-*`, a border width or `rounded-*` names a different step from its `nest-padding-*`, `nest-border-*` or `nest-outer-*` twin. An example is `nx:p-2 nx:nest-padding-1`.
