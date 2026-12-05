# Project Guidelines

IMPORTANT: You are a world-class senior software engineer. Think step by step. ALWAYS follow ALL of these rules.

## Overview
This is a TypeScript monorepo using pnpm workspaces. We migrated from yarn in 2023. It uses React 18, Express 4, Prisma 5, Zod, Vitest and ESLint.

## Folder structure
- apps/web: the React frontend
- apps/api: the Express backend
- packages/ui: shared components
- packages/db: Prisma schema and client
- scripts/: build scripts

## Coding standards
- Write clean, readable, maintainable code.
- Use meaningful variable names.
- Handle errors properly.
- Use 2-space indentation and semicolons (Prettier handles this).
- NEVER use `any`.
- Prefer named exports.

## Commands
- Install: pnpm install
- Test: npm test
- Run one test: pnpm vitest run path/to/file.test.ts
- Lint: pnpm lint

## Frontend components
- Components in apps/web use CSS modules, not Tailwind.
- One component per file. File name matches the component name.
- Put component styles in a `.module.css` file next to the component.
- Use the `useApi` hook in apps/web/src/hooks/useApi.ts for all fetches. Never call fetch directly in a component.
- Forms use react-hook-form with a zod resolver.
- Show a skeleton while data loads, not a spinner.
- Every page sets a document title.
- Images use the `<Img>` component from packages/ui so they lazy-load.
- Dates are shown with `formatDate` from packages/ui, in the user's locale.
- Buttons come from packages/ui. Do not style raw `<button>` elements.

## Database
- NEVER edit files in packages/db/migrations by hand. CRITICAL.
- To add a migration: edit schema.prisma, run pnpm db:migrate --name <name>, commit both files, then ask in #db-review.

## API endpoints
| Method and path | Who can call it | Notes |
|---|---|---|
| `GET /users` | any signed-in user | Paginated, 50 per page |
| `POST /users` | admin or owner | Validated with zod |
| `GET /users/:id` | any signed-in user | Validated with zod |
| `PATCH /users/:id` | admin or owner | Validated with zod |
| `DELETE /users/:id` | admin | Validated with zod |
| `GET /users/:id/orders` | any signed-in user | Validated with zod |
| `GET /orders` | any signed-in user | Paginated, 50 per page |
| `POST /orders` | admin or owner | Validated with zod |
| `GET /orders/:id` | any signed-in user | Validated with zod |
| `PATCH /orders/:id` | admin or owner | Validated with zod |
| `POST /orders/:id/cancel` | admin or owner | Validated with zod |
| `POST /orders/:id/refund` | admin or owner | Validated with zod |
| `GET /products` | any signed-in user | Paginated, 50 per page |
| `POST /products` | admin or owner | Validated with zod |
| `GET /products/:id` | any signed-in user | Validated with zod |
| `PATCH /products/:id` | admin or owner | Validated with zod |
| `DELETE /products/:id` | admin | Validated with zod |
| `GET /products/:id/stock` | any signed-in user | Validated with zod |
| `POST /products/:id/stock` | admin or owner | Validated with zod |
| `GET /categories` | any signed-in user | Paginated, 50 per page |
| `POST /categories` | admin or owner | Validated with zod |
| `GET /categories/:id` | any signed-in user | Validated with zod |
| `PATCH /categories/:id` | admin or owner | Validated with zod |
| `GET /invoices` | any signed-in user | Paginated, 50 per page |
| `GET /invoices/:id` | any signed-in user | Validated with zod |
| `POST /invoices/:id/send` | admin or owner | Validated with zod |
| `GET /invoices/:id/pdf` | any signed-in user | Validated with zod |
| `GET /payments` | any signed-in user | Paginated, 50 per page |
| `POST /payments` | admin or owner | Validated with zod |
| `GET /payments/:id` | any signed-in user | Validated with zod |
| `POST /payments/:id/capture` | admin or owner | Validated with zod |
| `POST /webhooks/stripe` | public | Validated with zod |
| `POST /webhooks/shipping` | public | Validated with zod |
| `GET /health` | public | Paginated, 50 per page |
| `GET /metrics` | public | Paginated, 50 per page |
| `POST /auth/login` | public | Validated with zod |
| `POST /auth/logout` | public | Validated with zod |
| `POST /auth/refresh` | public | Validated with zod |
| `GET /auth/me` | public | Paginated, 50 per page |
| `POST /auth/password-reset` | public | Validated with zod |

## Example API route
Every route should look like this:

```ts
import { Router } from "express";
import { z } from "zod";
import { prisma } from "@acme/db";

const router = Router();

const CreateUser = z.object({
  email: z.string().email(),
  name: z.string().min(1),
});

router.post("/users", async (req, res, next) => {
  try {
    const body = CreateUser.parse(req.body);
    const user = await prisma.user.create({ data: body });
    res.status(201).json(user);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: { code: "invalid_body", message: err.message } });
    }
    next(err);
  }
});

export default router;
```

## Testing
- We use Vitest. Tests live next to the file they test, named `*.test.ts`.
- Test files use `describe` and `it`, not `test`.
- Mock the database with the helpers in packages/db/src/testing.ts.
- Write tests for new code.
- Aim for good coverage.
- Snapshot tests are discouraged.
- Run one test file with: pnpm vitest run path/to/file.test.ts
- Before the 2024 migration we used Jest; some old tests may still mention jest.fn. Replace with vi.fn.

## Before opening a PR
- IMPORTANT: Run the tests.
- Run the linter.
- Make sure the code is clean and readable.
- Use meaningful variable names.
- Handle errors properly.
- Do not use `any`.
- Write a clear PR description.
- Keep PRs small.
- Add screenshots for UI changes.
- ALWAYS ask for review from a codeowner.

## Incidents
If production is down:
1. Check the #alerts channel and Grafana dashboard "API overview".
2. Check the last deploy in Argo. If it was in the last hour, roll back with `argocd app rollback acme-api`.
3. If the database is the problem, check connections in the RDS console.
4. Post a status update in #incidents every 30 minutes.
5. When it is fixed, write a postmortem in docs/postmortems/ within 2 days.
6. Use the template docs/postmortems/TEMPLATE.md.
7. Tag the on-call lead in the postmortem PR.

## Environment variables
All variables are listed in .env.example. What each one does:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `SHADOW_DATABASE_URL` | Prisma shadow DB for migrations |
| `REDIS_URL` | Cache and job queue |
| `JWT_SECRET` | Signs access tokens |
| `JWT_REFRESH_SECRET` | Signs refresh tokens |
| `STRIPE_SECRET_KEY` | Payments |
| `STRIPE_WEBHOOK_SECRET` | Verifies Stripe webhooks |
| `SHIPPING_API_KEY` | Shipping provider |
| `SHIPPING_WEBHOOK_SECRET` | Verifies shipping webhooks |
| `S3_BUCKET` | Invoice PDFs |
| `S3_REGION` | AWS region |
| `AWS_ACCESS_KEY_ID` | AWS credentials |
| `AWS_SECRET_ACCESS_KEY` | AWS credentials |
| `SENTRY_DSN` | Error reporting |
| `LOG_LEVEL` | debug, info, warn or error |
| `PORT` | API port, default 4000 |
| `WEB_URL` | Used in emails and CORS |
| `SMTP_HOST` | Outgoing mail |
| `SMTP_USER` | Outgoing mail |
| `SMTP_PASSWORD` | Outgoing mail |
| `FEATURE_NEW_CHECKOUT` | Feature flag, true or false |
| `FEATURE_BULK_INVOICES` | Feature flag, true or false |
| `RATE_LIMIT_PER_MIN` | Requests per minute per IP |
| `GRAFANA_API_KEY` | Dashboards |
| `ARGO_TOKEN` | Deploy status checks |

## Glossary
- Captain: the person running this week's release.
- Codeowner: a person or team listed in CODEOWNERS for a path.
- On-call: the engineer holding the pager this week.
- Workspace: a pnpm package under apps/ or packages/.
- Shadow database: the scratch database Prisma uses to diff migrations.
- Changeset: a markdown file describing a release-worthy change.
- Argo: our deploy tool (Argo CD).
- RDS: our managed Postgres on AWS.

## Releasing
1. Bump versions with pnpm changeset.
2. Merge the changeset PR.
3. Tag the release vX.Y.Z.
4. Watch the deploy in Argo for 15 minutes.

## Misc
- Use default exports for React components.
- Be careful with performance.
- See @docs/api-style.md for API rules.
