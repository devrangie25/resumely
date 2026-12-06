# E2E tests (Playwright)

## Prerequisites

1. `.env.local` with Supabase URL and publishable key (see `.env.example`).
2. Local Supabase: `npx supabase start` and `npx supabase db reset` for authenticated flows.
3. `NEXT_PUBLIC_ENABLE_DEV_LOGIN=true` for the dev-login E2E (`e2e/auth.spec.ts`).

Install browsers after `npm install`:

```bash
npx playwright install chromium
```

## Commands

- `npm run test:e2e` — run all E2E tests (starts `npm run dev` if needed).
- `npm run test:e2e:ui` — interactive UI mode.
- `npm run test:e2e:report` — open the HTML report.

Public smoke tests run without Supabase. Authenticated tests skip automatically when dev login is disabled.

## Template layout audit

`e2e/template-layout-audit.spec.ts` registers a fresh account, seeds **all 22 templates** with full multipage fixture data (same content as `scripts/seed-multipage-resumes.mts`), then for each template captures the **preview** screenshot and **downloads a PDF** under `test-results/template-audit/`. A markdown summary is written to `test-results/template-audit/report.md`.

```bash
npm run test:e2e -- e2e/template-layout-audit.spec.ts
```

Requires local Supabase (`npx supabase start`) and `.env.local` pointed at it. This spec is slow (~several minutes) because it generates 22 PDFs in the browser.