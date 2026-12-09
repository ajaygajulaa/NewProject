# NE-5 Add product seed data

## Summary
Add product seed generator, seed.sql and seedRowCount

## What changed
- `scripts/generate-seed.js`: dependency-free, deterministic generator.
- `data/seed.sql`: generated, committed (150,000 rows, ~9.8 MB).
- `src/seedInfo.js`: `seedRowCount()` returns 150000; `src/seedInfo.test.js`.
- `eslint.config.js`: Node globals for scripts and JS files.
- README: seed data section.

## Decisions
- Rows are written as multi-row `INSERT INTO products VALUES` statements (1000 rows each) to keep the file near 9 MB; single-row inserts would be ~14 MB.
- Descriptions are exactly 40 characters.

## How each criterion is met
- seed.sql exists with 150,000 rows, ~9 MB: `src/seedInfo.test.js` "matches the number of rows" and "roughly 9 MB".
- Script generates it: run twice, identical md5.
- `seedRowCount()` returns 150000: "returns 150000" test.

## How to verify
`node scripts/generate-seed.js && git status`, then `npm test`, `npm run lint`, `npm run typecheck`.

## Tests
Added 3 tests. Re-run again on review request (size re-checked): regenerated seed.sql is 9,832,067 bytes (~9.8 MB, within the 7-11 MB test bound), 150,000 rows, md5 unchanged (6dbb7256...). npm test: 4 passed. Lint and typecheck clean.

## Docs updated
README.md

## Open questions
None.
