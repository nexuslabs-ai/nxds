# Branches, Commits and Pull Requests

Use the `gh` CLI for everything on GitHub, with your own account. Read the owner, the repository and the default branch from the git remote. Don't hardcode them.

## Branches

Name a branch `{username}/issue-{number}-{short-title}`, such as `sam/issue-42-add-search`. Without an issue, use `{username}/{short-title}`. Never push straight to the default branch.

## Commits and PR titles

Both use the conventional commit format, `{type}({scope}): {description}`:

- `feat(search): add recent searches`
- `fix(auth): refresh an expired token once`
- `ci: cache the browser download`

| Change             | Type            |
| ------------------ | --------------- |
| Feature            | `feat`          |
| Bug fix            | `fix`           |
| Restructured code  | `refactor`      |
| Documentation      | `docs`          |
| Tests only         | `test`          |
| Tooling, pipelines | `chore` or `ci` |

In the body, say what changed and why, in a few short points.

## Pull requests

```markdown
## Summary

- What changed, and why

## GitHub Issue

Closes #123

## Test Plan

- [ ] How to check it works
```

- Write `Closes #123`, so merging the PR closes its issue. Leave the section out if there is no issue.
- To find the issue behind a PR, look for `Closes #123`, then for any other `#123`. If there is none, ask.

## Reviews

| You found         | Event             |
| ----------------- | ----------------- |
| Nothing           | `APPROVE`         |
| Minor issues only | `COMMENT`         |
| Blocking issues   | `REQUEST_CHANGES` |

On your own PR, always use `COMMENT`, because GitHub rejects the other two from the author.

Post the summary and every inline comment as one review:

```bash
gh api repos/{owner}/{repo}/pulls/{number}/reviews --method POST --input - <<'JSON'
{
  "body": "Summary of the review",
  "event": "COMMENT",
  "comments": [{ "path": "src/file.ts", "line": 42, "body": "What is wrong, and how to fix it" }]
}
JSON
```
