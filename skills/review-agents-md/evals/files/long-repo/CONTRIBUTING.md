# Contributing to Acme

## Welcome

- Thanks for contributing to Acme! This guide is for everyone who works on the codebase: employees, contractors and the occasional outside contributor.
- Please read it once before your first PR. It takes about ten minutes.

## Code of conduct

- Be kind. Assume good intent. Disagree about code, not people.
- Report problems to conduct@acme.example. Reports are confidential.
- Harassment of any kind is not tolerated, in PRs, issues, chat or in person.

## Getting set up

1. Install Node 20 (we recommend fnm or nvm).
2. Install pnpm 9: `corepack enable`.
3. Clone the repo and run `pnpm install`.
4. Copy `.env.example` to `.env` and ask in #dev-help for the shared dev secrets.
5. Start Postgres with `docker compose up db`.
6. Run `pnpm db:migrate` to create the schema.
7. Run `pnpm dev` and open http://localhost:3000.
- If something fails, search #dev-help first; most setup problems have been answered there.

## Branches

- Branch from main. Name branches `<your-initials>/<short-description>`, for example `ab/fix-login-redirect`.
- Rebase on main before asking for review. Do not merge main into your branch.
- Delete your branch after it is merged.

## Commit messages

- We use Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`.
- Write the subject in the imperative mood, under 72 characters.
- Explain why in the body, not what. The diff shows what.
- Reference the Linear issue in the footer: `Refs: ACME-123`.

## Pull requests

- Keep PRs under 400 lines of diff where possible.
- Fill in the PR template completely.
- Add screenshots or a short video for UI changes.
- Request review from a codeowner. CODEOWNERS assigns one automatically.
- Two approvals are needed for changes in packages/db.
- Respond to review comments within one working day.
- Resolve conversations only after the reviewer agrees.

## Code review

- Review within one working day.
- Be specific: suggest a change, don't only point at a problem.
- Use 'nit:' for optional comments.
- Approve when it's good enough, not when it's perfect.
- Check tests, error handling and naming.
- Ask questions when something is unclear rather than guessing.

## Style

- Prettier formats everything; run `pnpm format` or use the editor plugin.
- ESLint catches most other issues; run `pnpm lint`.
- Prefer small functions with clear names.
- Write comments for why, not what.
- Avoid abbreviations in names except well-known ones (id, url, api).
- Keep files under 300 lines; split them when they grow.

## Testing

- Every bug fix needs a test that fails before the fix.
- New features need unit tests and, for UI, a Playwright test.
- Run `pnpm test` before pushing.
- Flaky tests: mark with `.skip` and open a ticket. Never leave a flaky test running in CI.

## Documentation

- Public API changes need an update to docs/api-style.md or the OpenAPI spec.
- User-facing changes need a changelog entry via `pnpm changeset`.
- Architecture decisions go in docs/adr/ using the ADR template.

## Security

- Never commit secrets. The pre-commit hook scans for them, but don't rely on it.
- Report vulnerabilities to security@acme.example, not in public issues.
- Dependencies are updated weekly by Renovate. Review those PRs like any other.

## Releases

- Releases happen every Tuesday and Thursday.
- The release captain rotates weekly; see the calendar.
- Hotfixes can ship any time with approval from the on-call lead.

## Getting help

- #dev-help for setup and tooling questions.
- #frontend, #backend and #db for area-specific questions.
- Office hours with the platform team every Wednesday at 14:00.

## Glossary

- Captain: the person running this week's release.
- Codeowner: a person or team listed in CODEOWNERS for a path.
- On-call: the engineer holding the pager this week.
- Postmortem: a written review of an incident, without blame.
