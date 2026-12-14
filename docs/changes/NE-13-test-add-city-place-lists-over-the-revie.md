## Summary

Add 10 city place lists and placeCount()

## What changed

- Added `src/cities/city-01.ts` to `city-10.ts`, each exporting 1,100 places (`city01`..`city10`), one per line, with no header comment.
- Added `src/places.ts` with `cities` and `placeCount()` (returns 11000).
- Added `src/places.test.ts`.

## Decisions

- The files were written with a one-off script that was not kept or committed.
- Left the NE-2/NE-3 deliberate broken dependency untouched.

## How each criterion is met

- City files: `src/places.test.ts` "each city has 1100 places with the expected first and last entries"; a grep found no "generated" or "do not edit" in them.
- placeCount(): `src/places.test.ts` "placeCount returns 11000".

## How to verify

`npm test`, `npm run typecheck`, `npm run lint`, `npm run build` (needs the NE-2/NE-3 broken dependency removed, see Tests).

## Tests

- `npm ci` fails in the repo (E404 on `@factory-test/does-not-exist`, from NE-2); `vite.config.ts` also imports it (NE-3).
- Re-checked after review: every city file matches the spec line by line (awk), no "generated"/"do not edit" text. In a temp copy with that dependency and import removed: 3 tests passed, tsc and eslint clean.

## Docs updated

None.

## Open questions

None.
