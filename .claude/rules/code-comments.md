# Code Comments

Clear names and simple code come first. Add a comment only when the logic itself would still puzzle a reader.

| What you want to say                                            | Where it goes                |
| --------------------------------------------------------------- | ---------------------------- |
| Logic that isn't obvious, such as a cancellation guard          | Code comment                 |
| Work that is planned and tracked                                | `// TODO(#123):` in the code |
| Why you chose this approach, or what you gave up by choosing it | PR description               |
| A known limitation or gap                                       | PR description               |

## Comments are prose, never data

A comment explains the code to a reader. No tool should read a value from one. Put defaults, types and examples in code that is compiled or tested, so they can't go out of date.

## TODOs

A TODO names a tracked issue or milestone: `// TODO(#123):`. If the work isn't tracked, do it now (see `no-follow-up-deferral.md`). Don't use a TODO to note a limitation or an idea.

## Don't write

- A comment that repeats what the code says
- A comment about what the code used to do, or who asked for the change
- Several lines defending a shortcut
- "Keep in sync with…" (make the compiler or a test enforce it)
- Code that is commented out
