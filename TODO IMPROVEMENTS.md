# TODO IMPROVEMENTS

### Add a test framework and unit tests for the scoring/parsing logic
- **Category:** Test
- **What:** No test runner is installed at all (`package.json` has no `devDependency` for one, no `*.test.ts` files, no CI workflow). The most test-worthy logic is pure and easy to cover: `derivePersonaKey` and the streak/weekday/hour aggregation in `src/server/scan-transcripts.ts`, plus `compactNumber`/`formatHour`/`shortenToolName`/`wrapText` in `src/utils/format-utils.ts`.
- **Where:** `src/server/scan-transcripts.ts`, `src/utils/format-utils.ts`; new `*.test.ts` files; `package.json` `devDependencies`/`scripts`.
- **Why:** These are shipped, user-facing code paths (the persona label and every stat shown on the poster) with zero regression coverage. A bug here (like the UTC/local-time mismatch just fixed) can silently ship wrong stats.
- **Risk:** Requires adding a new dependency (e.g. `vitest`), which is out of scope for a no-new-dependency pass.
- **Effort:** Low-Medium.

### Add a CI workflow to run typecheck/build/tests on PRs
- **Category:** Feature
- **What:** Add `.github/workflows/ci.yml` running `npm ci`, `tsc --noEmit`, `npm run build`, and (once added) the test suite.
- **Where:** `.github/workflows/ci.yml` (new).
- **Why:** CONTRIBUTING.md describes a PR workflow but nothing currently verifies a PR builds or type-checks before merge.
- **Risk:** None to existing code, but is new infrastructure/process, not a bug fix.
- **Effort:** Low.
