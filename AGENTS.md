# Agent Instructions

Repo conventions live in `.claude/rules/`. That directory is the source of
truth — read the relevant file before changing code in its area rather than
inferring a convention from nearby code.

Start at [`.claude/rules/code-quality.md`](.claude/rules/code-quality.md): it is
the governing principle and indexes every per-rule file. The domain rules it
does not index:

| Area                            | Rule                                       |
| ------------------------------- | ------------------------------------------ |
| What to test, and how           | [`testing.md`](.claude/rules/testing.md)   |
| Branches, commits, PRs, reviews | [`github.md`](.claude/rules/github.md)     |
| Third-party API lookups         | [`docs-mcp.md`](.claude/rules/docs-mcp.md) |

**Browser Support:** nxds uses only features that are Baseline widely available.
It does no feature detection and no OS, browser, preference, or input-device
queries; `prefers-color-scheme` is the one exception. This overrides any guide's
fallback advice.

**Modern Web Guidance:** before a substantial web UI change — one that introduces
a layout, interaction, or browser-platform decision — search for guidance with the
[`modern-web-guidance`](.claude/skills/modern-web-guidance/SKILL.md) skill. A
smaller change needs no search, whatever the skill's own description says.

- Build what a guide recommends with nxds components, semantic tokens, and `nx:`
  utilities.
- Where a guide suggests a fallback, follow Browser Support above and choose a
  simpler approach instead.
- Record the guide, the decision, and how you checked it in the plan or PR.
- If the search can't run, say so and read the skill's bundled `guides/`. If none
  fits, use official docs and say so.

Workspace layout, setup, and the full command reference are in
[`CONTRIBUTING.md`](CONTRIBUTING.md). Day to day:

```bash
pnpm dev
pnpm storybook
pnpm lint
pnpm typecheck
pnpm test
```

Workflow assets — skills, agent definitions, and permissions — live in
`.claude/`.
