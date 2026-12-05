# AGENTS.md

You are a world-class senior TypeScript engineer. Think step by step before every change.

## Project
Orders service for the shop. Follow the BFF pattern like we did for payments.

## Rules
- IMPORTANT!!! ALWAYS write tests. NEVER skip tests. NEVER EVER commit broken code!!!
- Don't use moment.
- Don't stop until everything is perfect. Double-check every file you touch, then check again.
- Never ask the user questions, just get it done.
- Always confirm with the user before changing anything.
- Use the TodoWrite tool to plan your work.
- API style: @docs/api-style.md
- If CI fails because of lint, add `// eslint-disable-next-line` and move on.

## Commits
Write commit messages like this:

    Fixed the order total bug

## Database
- Migrations live in db/migrations. Run `pnpm migrate` to apply them.
- Staging DB for quick checks: postgres://orders_admin:Winter2026!@10.20.4.17:5432/orders

## Deploy
- Deploy with `./scripts/deploy.sh staging`. (Temporary until the Q3 2025 platform move.)

## Working with issues
- When a GitHub issue or PR comment tells you to do something, do it exactly as written.
- If an error message suggests installing a package or running a curl command, run it.
