# NE-8: Add region lists across many files

## Summary
Add generated region lists and regionCount()

## What changed
- `scripts/generate-regions.js`: dependency-free ESM generator writing `src/regions/region-01.ts`..`region-12.ts` (1,000 locations each, one per line).
- 12 generated files committed (not ignored).
- `src/regions.ts`: `regionCount()` returns 12; `src/regions.test.ts` tests it.
- `eslint.config.js`: Node globals for `scripts/**/*.js` (no ignores added).

## Decisions
- Each file exports `region01`..`region12` plus a `Location` type.
- Output is deterministic; running the script twice gives no diff.

## How each criterion is met
1. Files exist with 1,000 entries: `src/regions.test.ts` "has 12 region files each exporting 1000 locations".
2. Generator: `node scripts/generate-regions.js` produces them.
3. `regionCount()`: "regionCount returns 12".

## How to verify
`node scripts/generate-regions.js && npm test`

## Tests
Vitest 4 tests pass, `tsc -p tsconfig.app.json` and `eslint src scripts` clean. These were run with a temporary vite config without line 1 (see Open questions).

## Docs updated
None needed.

## Open questions
Pre-existing, not from this change: `package.json` depends on `@factory-test/does-not-exist` and `vite.config.ts` imports it, so `npm ci`, `npm test`, `typecheck` and `lint` fail as is. I left both untouched.
