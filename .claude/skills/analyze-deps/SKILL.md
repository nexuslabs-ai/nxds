---
name: analyze-deps
description: Analyzes a project's dependencies for security problems, outdated or abandoned packages, and better alternatives, then recommends what to upgrade, replace or remove. Use for a dependency check, a security audit, or before planning an upgrade.
argument-hint: '[package or path]'
context: fork
agent: devops
---

# Analyze dependencies

Analyze this project's dependencies and recommend what to do about them. This is analysis only, so don't change any files.

Scope: $ARGUMENTS

The scope is a package or a path. If it is empty, cover the whole project.

1. **Find every dependency.** Look for manifests and lockfiles in every language the project uses. Include the ones that are easy to miss: CI actions, container base images, build tools, runtimes, and versions pinned inside scripts.
2. **Check them with the project's own tools.** Look for known vulnerabilities, newer versions and deprecated packages. Use the registry or the release page where there is no command for it. A command that fails is not a clean result, so find one that works or report the gap.
3. **Work out who is exposed.** Separate what reaches users of the software from what only runs on developer machines and in CI. For an indirect dependency, find what brings it in.
4. **Research what matters:** vulnerable, deprecated and abandoned packages, and major upgrades. Read the official release notes and migration guides, then find the code that would have to change. For a vulnerability, find the lowest version that fixes it and check that version for problems of its own.
5. **Question the choice.** Ask whether each of these packages is still needed, still maintained, and still what the industry would pick. A newer platform feature may replace it. Respect any limits the project sets on what it may depend on.
6. **Plan the order.** Group packages that have to move together because they are released as a set or tied by version ranges. Put the upgrades that unblock others first.

## Report

Start with what to do first and why. Then list the findings, most urgent first:

| Dependency | Now → recommended | Problem | Who is exposed | What it takes |
| ---------- | ----------------- | ------- | -------------- | ------------- |

- Link the source for each vulnerability, deprecation and breaking change.
- Name the files that would have to change, only where they would.
- Give routine minor and patch upgrades as one line with a count.
- Say what you couldn't check.
