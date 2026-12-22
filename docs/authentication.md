# Authentication

Resumely uses [Supabase Auth](https://supabase.com/docs/guides/auth) with the Next.js App Router and `@supabase/ssr`. Email/password and OAuth (Google, GitHub) share the same session cookies and callback route.

## Architecture

| Layer | Responsibility |
| --- | --- |
| `src/components/auth/*` | Login, register, social buttons, password flows |
| `src/app/auth/callback/route.ts` | OAuth PKCE code exchange, profile sync, safe redirect |
| `src/app/auth/confirm/route.ts` | Email OTP / magic-link verification |
| `src/lib/supabase/proxy.ts` | Session refresh, public routes, redirects to `/login` |
| `private.handle_new_user()` (Postgres) | Inserts `profiles` row on `auth.users` insert |
| `src/lib/auth/sync-profile-from-auth.ts` | After sign-in, fills empty profile fields from auth metadata |

Sessions are validated server-side via `supabase.auth.getClaims()` in server actions and `updateSession` in `src/proxy.ts`. The browser never holds OAuth client secrets—only the Supabase publishable key (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).

## Environment variables

Copy from `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL` — project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — anon/publishable key (not the service role)
- `APP_ENV` — `local`, `staging`, or `prod` (server-only deployment indicator)
- `NEXT_PUBLIC_SITE_URL` — canonical origin for SEO metadata (per environment; see `.env.example`)

OAuth secrets are **not** stored in this app. Configure them in the Supabase dashboard (hosted) or via env substitution in `supabase/config.toml` (local CLI).

## Supabase dashboard (hosted project)

For staging vs production projects and migration steps, see **[supabase-hosted-setup.md](./supabase-hosted-setup.md)**.

1. **Authentication → URL configuration**
   - Site URL: `https://getresumely.app`
   - Redirect URLs (add each):
     - `http://localhost:3000/auth/callback`
     - `http://127.0.0.1:3000/auth/callback`
     - `https://staging.getresumely.app/auth/callback`
     - `https://getresumely.app/auth/callback`

2. **Authentication → Providers**
   - Enable **Google** and **GitHub**
   - Paste each provider’s client ID and secret from the vendor consoles below

3. **Email** provider remains enabled for password sign-up and sign-in.

### Google Cloud

1. APIs & Services → Credentials → OAuth 2.0 Client ID (Web application).
2. Authorized redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`
3. Copy Client ID and Client Secret into Supabase Google provider settings.

### GitHub

1. GitHub → Settings → Developer settings → OAuth Apps.
2. Authorization callback URL: `https://<project-ref>.supabase.co/auth/v1/callback`
3. Copy Client ID and Client Secret into Supabase.
4. If users hide their email, ensure the GitHub account has a public email or enable “email optional” for GitHub in Supabase/local config.

## Local development

```bash
npx supabase start
npx supabase db reset   # applies migrations + seed
```

`supabase/config.toml` lists `additional_redirect_urls` for localhost callbacks. For local OAuth, set provider secrets via env vars referenced in `config.toml` (see `[auth.external.google]` and `[auth.external.github]`)—do not commit real secrets.

Run the app:

```bash
npm run dev
```

Social buttons call `signInWithOAuth` with `redirectTo` `{origin}/auth/callback?next=<safe-path>`. The callback route runs `exchangeCodeForSession`, syncs the profile, and redirects.

## Redirect safety

`getSafeRedirectPath` (`src/lib/auth/safe-redirect.ts`) only allows same-app relative paths and blocks `/login` and `/register` to avoid redirect loops and open redirects.

## Profiles and account linking

- One `profiles` row per `auth.users` id (trigger on signup).
- `auth_provider` records the provider at account creation.
- OAuth metadata (`full_name`, `picture` / `avatar_url`, email) fills **empty** profile fields only; user-edited data is not overwritten.
- **No automatic account merge by email.** To use multiple providers on one account, sign in, open **Profile → Sign-in methods**, and link another provider (`linkIdentity`).

## Password and email flows

- Register / login: `signUp` / `signInWithPassword` via browser client.
- Email confirmation and password reset use `/auth/callback` or `/auth/confirm` with the same safe `next` handling.

## Testing

```bash
npm test                              # unit tests (redirect + oauth profile helpers)
npm run test:e2e -- e2e/auth.spec.ts  # UI + OAuth callback redirect checks
```

Real Google/GitHub login requires valid provider credentials in Supabase; automated tests mock or skip OAuth unless credentials are configured.

## Security checklist

- [ ] Service role key not in client or `.env.example`
- [ ] Redirect URLs allowlist matches deployed origins
- [ ] RLS enabled on `profiles` and `resumes` (default migrations)
- [ ] Protected routes go through `updateSession` (`src/proxy.ts`)