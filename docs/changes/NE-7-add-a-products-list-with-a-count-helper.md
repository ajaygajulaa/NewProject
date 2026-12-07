# NE-7

## Summary
Add products data generator and countProducts helper

## What changed
- scripts/generate-products.js (no dependencies) writes data/products.csv (header + 2,000 rows) and vendor/products-data.js (500 objects, one per line).
- Generated files committed; data/ and vendor/ not ignored.
- src/products.js: countProducts(rows) returns rows.length.
- src/products.test.js: unit tests.
- eslint.config.js: Node globals for scripts/**/*.js.

## Decisions
- Prices are deterministic (derived from id), so reruns give identical files.

## How each criterion is met
- CSV, data module and countProducts: src/products.test.js (all four tests).

## How to verify
node scripts/generate-products.js; npm test; npm run lint; npm run typecheck

## Tests
Added src/products.test.js. Re-checked after review request: generator rerun gives identical files; npm test 5 passed; lint and typecheck clean.

## Docs updated
None needed.

## Open questions
None.
