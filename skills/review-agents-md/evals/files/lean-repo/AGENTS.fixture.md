# Agent notes

## Commands
- Install: `pnpm install`
- Test all: `pnpm test` · one file: `pnpm vitest run <path>`
- Lint and typecheck: `pnpm lint && pnpm typecheck`
- Regenerate GraphQL types: `pnpm codegen`

## Gotchas
- `src/legacy/` looks unused, but the nightly billing job imports it. Don't delete or move files there.
- `src/generated/` is written by `pnpm codegen`. Edit `schema.graphql` and rerun instead of editing it.
- Throw errors with the helpers in `src/lib/errors.ts`; the API layer maps them to HTTP status codes.

## Before a PR
- Run `pnpm lint && pnpm test`. CI blocks on both.
