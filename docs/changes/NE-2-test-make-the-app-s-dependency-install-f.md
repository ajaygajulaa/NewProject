## Summary

Add a missing dependency to fail install on purpose

## What changed

- Added `"@factory-test/does-not-exist": "1.0.0"` to `dependencies` in `package.json`.

## Decisions

- This is a deliberate failure test for Factory's "Couldn't start" screen. The lockfile was not edited, and the dependency must not be removed to make install pass.

## How each criterion is met

- Dependency listed: checked by reading `package.json` (JSON parse of `dependencies["@factory-test/does-not-exist"]`). No automated test was added, since the change is intentionally broken config.
- No other file changed: `git status` shows only `package.json` and this note.

## How to verify

Run `npm ci`. It fails because the package is not on the npm registry.

## Tests

- Parsed `package.json` and confirmed the dependency is `1.0.0`.
- `npm ci` is expected to fail at install (E404); see the result in the ticket comments.
- Project tests, typecheck and lint were not run because they need a successful install.

## Docs updated

None.

## Open questions

None.
