# NE-4

## Summary
Add fake login and home page

## What changed
New `LoginPage` and `HomePage`; `App` switches on in-memory email state. Starter counter replaced. README updated.

## Decisions
No routing or backend; any non-empty email and password is accepted. The starter counter test was replaced because the starter page was removed.

## How each criterion is met
- Home page after any login: "any email and password shows the home page welcome"
- Empty fields blocked: "empty email or password does not log in"
- Login first / logout: "shows the login form first", "log out returns to the login form"

## How to verify
`npm run dev`, log in with anything, then log out.

## Tests
Four tests in `src/App.test.tsx`. Re-run: Re-run again after review feedback ("re run", "check again"), no code changes needed: `npm test` 4 passed; `npm run lint` clean; `npm run typecheck` clean.

## Docs updated
README.md

## Open questions
None.
