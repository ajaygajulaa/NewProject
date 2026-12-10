# NE-10

## Summary
Add generator script, data files, zone lists and zoneCount

## What changed
- `scripts/generate-all.js` (ES module, no dependencies) writes `data/big-dump.sql` (150,000 lines), `data/catalog.json` (20,000 items, one per line) and `src/zones/zone-01.ts`..`zone-14.ts` (800 rows each).
- Generated files are committed; nothing added to `.gitignore`.
- `src/zones.ts` exports `zoneCount()` (returns 14); `src/zones.test.ts` tests it.

## Decisions
- The dump is about 11 MB, not 9 MB: the specified row format is 75 bytes/line, so 150,000 lines give 11.3 MB. The catalog is 1.1 MB. I kept the line counts and format as specified.
- Zone files export `zoneNN` constants.

## How each criterion is met
1. Files exist after running the script (checked sizes and line counts).
2. Deleted `data/` and `src/zones/`, reran `node scripts/generate-all.js`; all 16 files were recreated.
3. `src/zones.test.ts` ("zoneCount returns 14").

## How to verify
`node scripts/generate-all.js`, then `npm test`.

## Tests
Run in a temp copy with the broken `@factory-test/does-not-exist` dependency removed: vitest 2 files / 2 tests passed; typecheck and lint clean. In the repo itself `npm ci` fails (pre-existing, from that unresolvable dependency, see NE-2/NE-3).

## Docs updated
None needed.

## Open questions
None.
