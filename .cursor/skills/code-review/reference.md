# Resumely code review reference

Read when steps 3–4 need project-specific checks. Primary source: [AGENTS.md](../../../AGENTS.md).

## Commands (run when relevant to the diff)

- `npm run lint` — UI and app code changes
- `npm test` — logic covered by unit tests
- `npm run build` — types, server actions, routing

## Architecture quick checks

- Server data: `@/lib/supabase/server`; client-only Supabase: `@/lib/supabase/client`
- Mutations: `"use server"` in `src/lib/*/actions.ts`; `getClaims()`, user scoping, Zod `safeParse`, `revalidatePath`
- New public routes: `isPublicPath` in session proxy or login is required
- Default Server Components; `"use client"` only for interactivity / browser APIs
- Resume/profile writes: `resumeContentSchema`, `profileSchema`, `isTemplateId`

## Security quick checks

- No secrets in client or committed env files
- Auth enforced in server actions and route handlers (RLS is backstop only)
- `/admin`: `isSuperAdmin` on server, not client-only
- DB/auth/RLS/storage/grants changes: flag for explicit approval
- PDF and email: no logging of tokens or raw payloads

## UI (when diff touches `src/components` or `src/app`)

See [.cursor/rules/frontend-standards.mdc](../../rules/frontend-standards.mdc).