# Resumely

Free web-based resume generator. Create an account, pick a template, edit your details, preview, and download a PDF.

## Stack

- Next.js, TypeScript, Tailwind CSS, shadcn/ui
- Supabase Auth and Postgres with Row Level Security

## Setup

1. Use Node 22 (`nvm use`).
2. Copy `.env.example` to `.env.local` and add your Supabase URL and publishable key.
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

`supabase/seed.sql` creates the confirmed dev user.

### Dev login

When `NEXT_PUBLIC_ENABLE_DEV_LOGIN=true`:

- Email: `dev@resumely.local`
- Password: `devpassword123`

Turn this flag off in production.

### Social login

Google and GitHub use Supabase `signInWithOAuth` and `/auth/callback`. Full setup (provider consoles, redirect URLs, account linking): **[docs/authentication.md](docs/authentication.md)**.

Quick redirect URLs to allow in Supabase:

- `http://localhost:3000/auth/callback`
- Your production origin `/auth/callback`

## Cursor (agents, skills, rules)

Project subagents, skills, and rules live under `.cursor/`. See [.cursor/README.md](.cursor/README.md) for how to invoke them.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm test` — Vitest unit tests
- `npm run test:e2e` — Playwright E2E (see `e2e/README.md`)
