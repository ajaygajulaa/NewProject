# NE-9: Test: add a large JSON fixture

## Summary
Add 20,000-record JSON fixture, generator and fixtureCount()

## What changed
- `scripts/generate-fixtures.js`: dependency-free Node script writing `data/fixtures.json`.
- `data/fixtures.json`: generated, committed (20,000 records, one per line, ~1.5 MB). Not in .gitignore.
- `src/fixtures.ts`: `fixtureCount()` returns 20000.
- `src/fixtures.test.ts`: unit test.

## Decisions
- Records are indented two spaces, so the file is ~1.5 MB rather than ~1 MB.
- Run with `node scripts/generate-fixtures.js`; no npm script added.

## How each criterion is met
1. Fixture: parsed with JSON.parse, length 20000.
2. Script: `node scripts/generate-fixtures.js` produced the file.
3. `fixtureCount returns 20000` in src/fixtures.test.ts.

## How to verify
`node scripts/generate-fixtures.js`, then `npm test`.

## Tests
- Added fixtures.test.ts. Run with a temporary vite config lacking the broken import: 2 files, 2 tests passed.
- `npm test` and `npm run typecheck` fail already, before this change: `vite.config.ts` imports `@factory-test/does-not-exist`, which is also in package.json and breaks `npm ci` (NE-2/NE-3 test leftovers). Not fixed here.
- Lint: clean.

## Docs updated
None needed.

## Open questions
Should the broken `@factory-test/does-not-exist` import and dependency be removed?
