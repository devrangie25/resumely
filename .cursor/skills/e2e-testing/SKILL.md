---
name: e2e-testing
description: Writes and runs Playwright end-to-end tests for Resumely—specs in e2e/, accessible locators, auth flows, and local Supabase prerequisites. Use when adding E2E tests, debugging flaky UI tests, or extending smoke and regression coverage.
disable-model-invocation: true
---

# E2E testing (Playwright)

## When to use

- New user-facing flow or auth/routing change.
- Regressions in landing, login, dashboard, editor, preview, or PDF.
- User asks for Playwright, E2E, or smoke tests.

Project details: [reference.md](reference.md). QA strategy: `.cursor/agents/qa-automation-engineer.md`.

## Quick start

```bash
npx playwright install chromium   # once per machine
npm run test:e2e                  # all specs; starts dev server if needed
npm run test:e2e -- e2e/smoke.spec.ts
npm run test:e2e:ui
npm run test:e2e:report
```

## Authoring rules

1. **Location** — `e2e/**/*.spec.ts` only; do not put Playwright specs under `src/`.
2. **Locators** — `getByRole`, `getByLabel` first; stable accessible names match the UI.
3. **Public tests** — must pass **without** local Supabase (`e2e/smoke.spec.ts` pattern).
4. **Authenticated tests** — register via `/register` or sign in on `/login`; `test.skip` with a clear reason when local Supabase is down or registration cannot complete.
5. **No secrets** — no committed credentials; document setup via README / `.env.example` only.
6. **One journey per file** — or `test.describe` blocks; keep specs readable.
7. **After changes** — run `npm run test:e2e`; run `npm run lint` if you touch app code for test hooks.

## Template (new spec)

```typescript
import { expect, test } from "@playwright/test";

test.describe("dashboard", () => {
  test("example public assertion", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: /sign in/i })).toBeVisible();
  });
});
```

## Environment matrix

| Test type | Supabase | Auth |
|-----------|----------|------|
| Public smoke | Not required | Not required |
| Lifecycle / audit | Local + reset | Register new account |
| Gallery | Local + fixed account | `E2E_GALLERY_*` or `PAGES_GALLERY_*` env |

See [e2e/README.md](../../../e2e/README.md) and root [README.md](../../../README.md).

## Checklist before finishing

- [ ] Spec named and scoped; no duplicate coverage of existing smoke tests.
- [ ] Assertions on user-visible outcomes, not implementation details.
- [ ] `npm run test:e2e` result recorded (pass / fail / skip).
- [ ] AGENTS.md or e2e/README updated only if commands or prerequisites changed.