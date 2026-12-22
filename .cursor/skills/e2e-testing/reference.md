# Resumely E2E reference

## Config (`playwright.config.ts`)

- **testDir**: `./e2e`
- **baseURL**: `PLAYWRIGHT_BASE_URL` or `http://127.0.0.1:3000`
- **browser**: Chromium only
- **webServer**: `npm run dev` (reuses existing server locally; fresh in CI when `CI` is set)
- **reports**: HTML under `playwright-report/` (gitignored)

## Existing coverage

| File | Tests |
|------|--------|
| `e2e/smoke.spec.ts` | Landing hero, login form, dashboard → login redirect |
| `e2e/auth.spec.ts` | OAuth callback redirects, register validation, protected routes |

**Backlog** (typical next specs): create resume, edit save, preview, PDF trigger, logout.

## Auth helpers (patterns)

Register a fresh account or sign in with email/password on `/login`. Dashboard heading: **Your resumes**.

Skip when local Supabase is unavailable:

```typescript
const { ready } = supabasePublicEnv();
if (!ready) {
  test.skip(true, "Configure .env.local with local Supabase (see e2e/README.md).");
}
```

Lifecycle and layout-audit specs use `authenticateForLifecycle` / `authenticateForLayoutAudit` (register → dashboard).

## Routing / auth expectations

- Unauthenticated `/dashboard` → `/login` (session proxy).
- Public routes must stay in `isPublicPath` or smoke tests for “public” URLs will fail.

## CI notes

- Ask before adding GitHub Actions.
- Smoke-only in CI is a valid first step (no Supabase).
- Set `CI=true` for retries and `github` reporter per config.

## Related commands (not E2E)

- `npm test` — Vitest unit tests (`src/**/*.test.ts`)
- `npm run build` — when routing/types change alongside UI tests