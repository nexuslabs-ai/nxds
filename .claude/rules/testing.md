# Testing

A test earns its place by catching something a real user of the code would notice. If nobody would notice, don't write it.

## Test what is exported, the way it is used

- Test only what the code exports, through those exports: its functions, components, props, events, commands or endpoints.
- Know who uses them. It is the developer who calls them, the person using the finished product, or both. Every test acts as one of them, doing something they would really do, and checks what they get back.
- Never test how it works inside: private functions, internal state, call order or file layout. If a refactor breaks a test but nothing changes for the user, the test was wrong.
- An internal helper has no tests of its own. The exports that use it cover it.
- When code is built in layers, test a behaviour in the layer that owns it. The layers above only prove that they are connected to it.

## Cover every way it is really used

List the ways people will use the export before you write anything:

- each option, and the options that affect one another
- each state, and each change of state while it is in use
- used alone, nested, repeated, and wrapped or extended by someone else's code
- every way to operate it: mouse, touch, keyboard and assistive technology
- empty, very long, missing and wrong input
- actions that are repeated, interrupted or out of order, and work that is slow or fails
- every environment it ships to

Then cover the list with as few tests as you can. One realistic task often covers several entries. Drop an entry if nobody would do it, or if it can't behave differently from one you already have.

## Tests not to write

- A test that repeats what the type checker, the linter, the framework or another test already proves.
- A test of the obvious, such as a value being passed along or something rendering without an error.
- A snapshot, or any frozen copy of the output.
- A test that only checks its own mocks.
- A test written to raise coverage.

## Write tests people can trust

- Use the real code and realistic data. Replace only what is slow, unpredictable or outside the project, such as the network or the clock.
- Find things the way the user does, by name, label or role.
- Check the result that matters, not every detail around it.
- Make each test stand alone and give the same result every time. Wait for a condition, never for a fixed time.
- Name the test after what the user is doing: "saving a form sends it once, however often Save is pressed".
- Don't skip a test, retry it, loosen it or raise its timeout to make it pass. Find out what is wrong.

## Check the test

Break the behaviour, watch the test fail for the right reason, then put the behaviour back. Delete a test that can't fail.
