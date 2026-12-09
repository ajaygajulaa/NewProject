# NE-6: Add a prebuilt catalog bundle

## Summary
Add prebuilt 150,000-item catalog bundle and catalogSize

## What changed
- `scripts/build-catalog.js`: dependency-free generator (deterministic) writing `vendor/catalog-data.js`.
- `vendor/catalog-data.js`: generated, committed; exports `items` (and default) with 150,000 `{id, name, price}`. `vendor/catalog-data.d.ts` types it.
- `src/catalog.js` with `catalogSize(items)` (+ `src/catalog.d.ts` for strict typecheck), `src/catalog.test.ts`.
- `eslint.config.js` ignores `vendor`. `.gitignore` untouched, so vendor/ is tracked.

## Decisions
- Kept `src/catalog.js` as the ticket asks; a `.d.ts` sibling satisfies strict TypeScript.
- vendor is excluded from lint because it is generated.

## How each criterion is met
Criterion 1: `src/catalog.test.ts` "counts 150000 items in the prebuilt bundle" and the catalogSize tests.

## How to verify
`node scripts/build-catalog.js && npm test`

## Tests
Re-run on request: generator re-run (output identical), `npm test`: 5 passed (4 in `src/catalog.test.ts`). `npm run lint`, `npm run typecheck`, `npm run build`: pass.

## Docs updated
None needed.

## Open questions
None. Note the bundle is not imported by the app, so it is not in the build output.
