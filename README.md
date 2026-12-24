# Resumely

Free web-based resume generator. Create an account, pick a template, edit your details, preview, and download a PDF.

## Stack

- Next.js, TypeScript, Tailwind CSS, shadcn/ui
- Supabase Auth and Postgres with Row Level Security

## Setup

1. Use Node 22 (`nvm use`).
2. Copy `.env.example` to `.env` and add your Supabase URL and publishable key. Local defaults: `APP_ENV=local`, `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.
3. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Local Supabase

```bash
npx supabase start
npx supabase db reset
```

`supabase/seed.sql` is intentionally empty. Register at `/register` for local sign-in. Sample-data scripts sign in with credentials you pass via env (see `scripts/seed-multipage-resumes.mts`).

### Social login

Google and GitHub use Supabase `signInWithOAuth` and `/auth/callback`. Full setup (provider consoles, redirect URLs, account linking): **[docs/authentication.md](docs/authentication.md)**.

Quick redirect URLs to allow in Supabase:

- `http://localhost:3000/auth/callback`
- `https://staging.getresumely.app/auth/callback`
- `https://getresumely.app/auth/callback`

### Deployed environments (Vercel)

Set these in the Vercel project for each target environment (Production vs Preview/staging):

| Target | `APP_ENV` | `NEXT_PUBLIC_SITE_URL` |
| --- | --- | --- |
| Production | `prod` | `https://getresumely.app` |
| Staging | `staging` | `https://staging.getresumely.app` |

Point DNS for `getresumely.app` and `staging.getresumely.app` at Vercel, then add the same Supabase redirect URLs as above.

Full checklist (branches, env sync script, DNS): **[docs/vercel-deployment.md](docs/vercel-deployment.md)**. **Production** deploys from **`main`**; **staging** (`staging.getresumely.app`) deploys from **`develop`** (dev).

## Cursor (agents, skills, rules)

Project subagents, skills, and rules live under `.cursor/`. See [.cursor/README.md](.cursor/README.md) for how to invoke them.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm test` — Vitest unit tests
- `npm run test:e2e` — Playwright E2E (see `e2e/README.md`)
