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

## Resume lifecycle

`e2e/resume-lifecycle.spec.ts` covers create/edit, sparse and multipage content, template family switching, preview page labels vs PDF page count, and PDF integrity checks (`%PDF`, size &gt; 5 KB). Requires local Supabase (or dev login with `pages@resumely.local` when registration is unavailable).

```bash
npm run test:e2e -- e2e/resume-lifecycle.spec.ts
```

If `next dev` is already on port 3000, use `PLAYWRIGHT_SKIP_WEBSERVER=1 PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000` to avoid a second dev server.

Seed helpers (`seed-resume.ts`, `seed-template-resumes.ts`) sign in via `supabase-as-user.ts` so inserts respect RLS.

## Pages gallery (fixed account)

One resume per template variant for manual/E2E review on a dedicated account (default `pages@resumely.local`).

```bash
PAGES_GALLERY_EMAIL=pages@resumely.local \
PAGES_GALLERY_PASSWORD='your-password' \
npx tsx scripts/seed-pages-template-gallery.mts

E2E_GALLERY_EMAIL=pages@resumely.local \
E2E_GALLERY_PASSWORD='your-password' \
PLAYWRIGHT_SKIP_WEBSERVER=1 PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 \
npm run test:e2e -- e2e/pages-template-gallery-audit.spec.ts
```

Output: `test-results/pages-gallery/manifest.json`, `report.md`, per-template PNG/PDF, and `docs/pages-template-gallery-status.md` (22-variant fix status).

## Template layout audit

`e2e/template-layout-audit.spec.ts` registers a fresh account, seeds **all 22 templates** with full multipage fixture data (same content as `scripts/seed-multipage-resumes.mts`), then for each template captures the **preview** screenshot and **downloads a PDF** under `test-results/template-audit/`. A markdown summary is written to `test-results/template-audit/report.md`.

```bash
npm run test:e2e -- e2e/template-layout-audit.spec.ts
```

Requires local Supabase (`npx supabase start`) and `.env.local` pointed at it. This spec is slow (~several minutes) because it generates 22 PDFs in the browser.