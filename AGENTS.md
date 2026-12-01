# Agent guide

This repository contains a small Todo demo used to exercise the software
factory. Keep application changes separate from changes to the factory.

## Read first

Before changing or reviewing code, read [CONSTITUTION.md](CONSTITUTION.md),
[ARCHITECTURE.md](ARCHITECTURE.md) and
[CODING_STANDARDS.md](CODING_STANDARDS.md). The constitution defines rule
precedence and human decision gates.

For product or UI changes, also read [PRODUCT.md](PRODUCT.md) and
[DESIGN.md](DESIGN.md). They distinguish intended behavior from current gaps;
a documented requirement is not evidence that the app already meets it.

## Commands

Use Node 22 or later. The app has no package dependencies, so an unchanged
checkout does not need `npm install`.

| Purpose | Command |
|---|---|
| Start the app on port 3000 by default | `npm start` |
| Run app tests, including architecture invariants | `npm test` |
| Run one app test file | `node --test backend/app.test.js` |
| Run factory and cockpit checks | `node --test ".github/factory/*.test.cjs" ".github/extensions/factory-cockpit/*.test.mjs"` |
| Shared setup in Linux, CI or Codespaces | `bash scripts/bootstrap.sh` |

`PORT` overrides the app port. Todo data is in memory and disappears when the
server restarts. See [ARCHITECTURE.md](ARCHITECTURE.md) for runtime details.

## Git workflow

- Start a task branch from the default branch; use the requested branch name
  when one is supplied. Preserve unrelated work.
- Commit the task's changes and open one pull request into the default branch.
  Write its body with the `pr` skill and declare the door.
- Ask the maintainer before every push, including subsequent updates.
- Leave merging to a human.

## Validation

Follow the constitution's test-first and evidence requirements.

- App changes: run `npm test`. Use the single-file command while iterating.
- Factory changes: run the factory and cockpit checks above.
- Documentation-only changes: check relevant links and documented commands;
  run documentation tests when applicable. A full app or factory run is not
  required solely for prose edits.

If a required check fails, stop and report the failure. Keep checks strict and
leave unrelated code unchanged. Proceed past a known unrelated failure only
after the maintainer explicitly accepts it. State what was not checked.

## Boundaries

Feature and review changes must not modify `.github/` unless the ticket itself
is about factory work there; review fixes for that ticket may change it too.

For work in `.github/`, `scripts/`, `.devcontainer/` or `docs/`, read
[the factory instructions](.github/instructions/factory.instructions.md).
Keep shared factory tooling free of app-specific rules; those belong in this
repository's root documents.

For backend or frontend changes, follow the corresponding scoped instructions
in `.github/instructions/`. Keep implementation within the ticket's scope;
the constitution governs ambiguous requirements and unrelated findings.
