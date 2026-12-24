---
name: implement
description: Plans a change, has the plan challenged by four reviewers, then builds it in phases once the user approves. Use to build a feature or fix from an issue, a spec or a description.
argument-hint: '[issue number, file or description]'
disable-model-invocation: true
---

# Implement

Build this: $ARGUMENTS

That is an issue number, a file or a description. If it is empty, build what the conversation has been about.

Write the plan and the code yourself. Only the plan review goes to other agents.

## 1. Understand it

- Read the issue or the spec, everything it links to, and the project's docs. Work out who needs this, what they will do with it, and how you will know it is done.
- Read the code you will change, the code that calls it, and anything similar that already exists.
- Look up the official docs for the exact version of every library and platform feature you will use. Search the web for how well-run projects solve the same problem.
- Ask about anything unclear that would change what you build.

## 2. Get on the right branch

On the default branch, create a branch named the way the project's rules say. If that name is taken, ask whether to continue on it. On any other branch, ask whether to stay there, unless the user has already said.

## 3. Draft the plan

Compare the real options and choose the best one, not the quickest. Follow the patterns the project already has where they are sound. Where one is wrong, or there is clearly a better way, plan to change it properly.

Write down:

- **Problem:** what it solves, and for whom
- **Approach:** what you chose and why, and what you turned down
- **Phases:** small steps in order, each one working on its own. For each, give the files, what changes, and how you will prove it works, including the tests worth having
- **Risks and decisions:** what could go wrong, and what the user has to decide

## 4. Have it challenged

Start these four agents at the same time. Give each one the full request, the full draft and its own question.

| Agent                 | Question                                                                                                                    |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `Explore`             | Does the code the plan relies on exist, and does it behave the way the plan says?                                           |
| `principal-architect` | Are the boundaries and the order of the phases right? What else does this change affect that the plan leaves out?           |
| `sde2`                | What is more complicated than it needs to be, already exists, or goes beyond the request?                                   |
| `tester`              | Which inputs, states and failures are missing? Does every phase have a real way to prove it works, without pointless tests? |

Tell each agent to check the plan against the source instead of trusting it, to change nothing, and to return only a list of findings. Each finding has a severity (`blocker`, `should-fix` or `optional`), the claim it challenges, the evidence with file and line, and the change it proposes.

Then decide on every finding yourself. Accept it and change the plan, or reject it with a reason. Never put off a blocker. Reject anything that only makes the work bigger than the request.

## 5. Get approval

Show the revised plan, then what the review changed:

| Finding | From | Accepted or rejected | What changed, or why not |
| ------- | ---- | -------------------- | ------------------------ |

**Wait for the user to approve it.** If they ask for changes, revise the plan and show it again.

## 6. Build it

Make a task list from the phases. For each phase:

1. Build only that phase. Follow the project's rules as you write, not afterwards. Reuse what exists, update everything the change touches, and delete what is no longer needed.
2. Run the project's checks for the code you changed: types, lint and **tests**. Fix the cause of every failure.
3. Commit only the files you changed, with a message in the project's format. Then start the next phase without waiting.

Stop and ask only when the plan turns out to be wrong, or a decision belongs to the user.

## 7. Prove it and report

Run everything the project runs before a push, then use the change the way its users will. Don't push or open a pull request unless the user asks.

Report:

- what was built, and anything that differs from the plan
- the commits, one line each
- what you checked and the result, including anything that failed or that you couldn't check
- what the user has to do next
