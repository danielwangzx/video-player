# Newcomer Classroom Platform

Monorepo powered by Nx + Next.js that delivers a classroom portal for teachers and new migrants. Supabase provides auth/database/storage, while Terraform codifies infra scaffolding. Everything can be brought up locally with `docker compose up`.

## Tech stack

- **Next.js (App Router)** for both the main app (`apps/web`) and the handbook (`apps/docs`)
- **Supabase** as Auth + Postgres + Storage (see `supabase/migrations`)
- **Shared packages**: UI kit, domain models, scheduling logic, Supabase repository
- **React Query + Zustand** for client state, **Tailwind CSS** for styling
- **Terraform** (`infra/terraform`) to template Supabase + hosting environments

## Getting started

```bash
pnpm install

# start dev servers
pnpm nx run web:dev
pnpm nx run docs:dev

# run tests and linting
pnpm nx run-many -t lint test --all
```

### Using Docker Compose

```bash
cp .env.example .env   # optional: override Supabase URL and keys
docker compose up
```

Services:

- `web` → http://localhost:3000 (teacher/student workspace, mocks enabled by default)
- `docs` → http://localhost:3001 (project handbook)

Supabase environment variables fall back to demo values unless you override them via `.env`.

## Repo layout

```
apps/
  web/        Next.js app with dashboard + course detail pages
  docs/       Lightweight handbook documenting the stack
packages/
  domain-model/      Types + sample data shared across the repo
  supabase-client/   Wrapper that calls Supabase or falls back to mocks
  ui/                Tailwind-based design system (buttons, cards, lists…)
  scheduling/        Timetable helpers (create/move/delete sessions)
  utils/             Formatting + className helpers
infra/terraform/     Modules for Supabase + hosting, env-specific configs
supabase/            SQL migrations, seed data, edge-function placeholders
```

## Supabase & Terraform

1. Apply the starter schema:

   ```bash
   supabase db push --file supabase/migrations/0001_initial.sql
   supabase db seed --file supabase/seed/seed-data.sql
   ```

2. Update `infra/terraform/envs/<env>/variables.tf` with real secrets and run `terraform init && terraform plan`.

3. The `modules/supabase` output exposes the environment variables that must be injected into Next.js deployments (and which are passed to Docker automatically).

## Development notes

- Auth is mocked via `apps/web/src/state/session-store.ts` until Supabase Auth is connected. Use `/auth/sign-in` to switch between teacher and student personas.
- `packages/supabase-client` centralises all Supabase calls—UI components never interact with Supabase directly.
- `packages/ui` exports headless components (Button, Card, LessonList, etc.) to keep app pages lean.
- `docker-compose.yml` sets up PNPM volumes for faster installs; remove the bind mount if you prefer immutable containers.

Happy shipping!
