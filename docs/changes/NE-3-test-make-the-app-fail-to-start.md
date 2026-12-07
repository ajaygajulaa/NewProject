# NE-3 Test: make the app fail to start

## Summary
Import a missing package so the app fails to start

## What changed
- `vite.config.ts`: first line is now `import "@factory-test/does-not-exist";`
- `package.json`: added `"@factory-test/does-not-exist": "1.0.0"` to dependencies

## Decisions
- Deliberate failure to exercise Factory's "Couldn't start" screen. No guard, no removal. Typecheck, build and tests are expected to fail and were not fixed.
- package-lock.json not touched (ticket says change nothing else).

## How each criterion is met
1. First line of vite.config.ts is the import (checked with `head -1`).
2. package.json dependencies contain the package at 1.0.0.
3. `git status` shows only package.json, vite.config.ts and this note.
No automated tests added: the failure is the intended behaviour.

## How to verify
Run `npx vite`: it fails because it cannot resolve `@factory-test/does-not-exist`.

## Tests
None added. `npx vite` was run once and failed to resolve the package, as intended.

## Docs updated
None.

## Open questions
None.
