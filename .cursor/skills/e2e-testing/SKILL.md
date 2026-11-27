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
4. **Authenticated tests** — prefer **Continue as Dev**; `test.skip` with a clear reason if dev login is hidden or Supabase is down (`e2e/auth.spec.ts` pattern).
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

| Test type | Supabase | Dev login |
|-----------|----------|-----------|
| Public smoke | Not required | Not required |
| Dev login → app | Local + seed | `NEXT_PUBLIC_ENABLE_DEV_LOGIN=true` |

See [e2e/README.md](../../../e2e/README.md) and root [README.md](../../../README.md).

## Checklist before finishing

- [ ] Spec named and scoped; no duplicate coverage of existing smoke tests.
- [ ] Assertions on user-visible outcomes, not implementation details.
- [ ] `npm run test:e2e` result recorded (pass / fail / skip).
- [ ] AGENTS.md or e2e/README updated only if commands or prerequisites changed.