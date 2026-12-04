# NE-1

## Summary
Add mock login page gating the starter app

## What changed
- New `src/LoginPage.tsx` (Username/Password form, validation error).
- `src/App.tsx`: in-memory signed-in state, Sign out button.
- `src/index.css`: form styles. `src/App.test.tsx`: updated and extended. README note.

## Decisions
- Sign-in is fake: any non-empty username and password works; no persistence.

## How each criterion is met
- Login form shown first: test "initially shows the login form".
- Empty validation: "empty submit shows an error and stays on login".
- Sign in reaches the starter page, counter works: "signing in shows the starter page and increments the counter".
- Sign out: "sign out returns to the login form".

## How to verify
`npm test`, `npm run lint`, `npm run typecheck`, `npm run dev`.

## Tests
Added 3 tests and updated the counter test to sign in first. `npm test`: 4 passed. Lint and typecheck: clean. No manual browser check was done.

## Docs updated
README.md

## Open questions
None.
