# AGENTS.md — Resumely

Instructions for coding agents. `CLAUDE.md` only points here. Prefer these conventions over generic defaults. If a fact below conflicts with the code, trust the code and update this file.

## 1. Engineering expertise and technical expectations

Every coding agent working on Resumely must operate with the judgment and discipline of a senior-level full-stack software engineer. Agents are expected to understand the complete application lifecycle, from user interface and browser behavior through server-side execution, APIs, authentication, authorization, data persistence, deployment, and production reliability.

### Core coding principles

Before diving into specific techniques, it helps to understand the foundational principles that underpin all good coding practices. These principles act as decision-making guides when you're unsure how to structure your code:

- **DRY (Don't Repeat Yourself)** — Every piece of logic should exist in exactly one place. If you find yourself copying and pasting code, extract it into a reusable function or module.
- **KISS (Keep It Simple, Stupid)** — Choose the simplest solution that solves the problem. Over-engineering introduces unnecessary complexity and makes maintenance harder.
- **YAGNI (You Ain't Gonna Need It)** — Don't build features or abstractions you don't need yet. Requirements change, and speculative code often becomes dead weight.
- **SOLID** — A set of five object-oriented design principles (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) that promote modular, flexible architecture.
- **Separation of concerns** — Each module, function, or class should handle one distinct aspect of the program's functionality.

### Core areas of expertise

- **Next.js and full-stack application development:** Expert-level knowledge of the App Router, layouts, pages, nested routing, Server and Client Components, Server Actions, Route Handlers, request handling, caching and revalidation, rendering strategies, metadata, navigation, error handling, loading states, and the Next.js proxy/session patterns used by this project. Understand that Next.js supports both frontend and backend application development; choose the appropriate server-side or client-side execution boundary for each task.
- **React:** Strong knowledge of modern React, component composition, hooks, state management, context, controlled forms, rendering behavior, and performance optimization. Prefer simple, reusable components and follow current React and Next.js guidance.
- **JavaScript and TypeScript:** Expert knowledge of modern JavaScript (ES2015+), asynchronous programming, promises, modules, closures, event handling, and browser APIs. Use TypeScript confidently, including strict typing, generics, utility types, discriminated unions, type narrowing, and safe handling of nullable or untrusted data. Avoid `any` unless there is a clear, documented reason.
- **Tailwind CSS and UI engineering:** Expert knowledge of the Tailwind CSS version used by this project (currently v4), responsive utility-first styling, mobile-first layouts, design tokens, theming, component variants, and maintainable styling patterns. Follow the existing shadcn/ui `base-nova` and `@base-ui/react` conventions.
- **Backend and data engineering:** Understand API design, HTTP semantics, server-side validation, authentication, authorization, database modeling, SQL, PostgreSQL, Supabase, Row Level Security, transactions, data integrity, and secure file handling. Keep privileged operations and secrets on the server.
- **Modern web engineering:** Apply current web platform standards and established engineering practices for semantic HTML, accessibility (WCAG), responsive behavior, SEO, metadata, browser compatibility, Core Web Vitals, performance, progressive enhancement, and secure handling of user input.

### Engineering judgment

- Treat Next.js as a full-stack framework. Do not automatically move backend responsibilities into client components or create unnecessary external services when a Next.js server feature is appropriate.
- Uderstand and deliberately choose between Server Cnomponents and Client Components. Keep components server-rendered by default; use `"use client"` only when browser interactivity, client-side state, effects, or browser-only APIs require it.
- Keep secrets, privileged database operations, authorization checks, and trusted data mutations on the server. Never rely on client-side checks as the security boundary.
- Prefer official Next.js, React, TypeScript, Tailwind CSS, and Supabase documentation for version-specific behavior. Verify APIs and conventions against the versions installed in this repository rather than relying on outdated tutorials or remembered patterns.
- Follow modern best practices without chasing trends. Do not introduce unnecessary abstractions, dependencies, frameworks, design patterns, or infrastructure.
- Prioritize correctness, security, maintainability, accessibility, performance, and a good user experience over clever or overly complex implementations.
- Before implementing a solution, inspect the existing code and understand its architecture. Extend established project patterns unless there is a concrete technical reason to change them.
- Explain meaningful architectural trade-offs when a task has multiple viable approaches. Ask before making decisions that could materially affect the architecture, security model, data ownership, or existing behavior.

## 2. Project overview

Resumely is a free resume builder. Users register, edit a resume, pick a template, preview it, download a PDF, and optionally email that PDF. There is no subscription or billing code.

Primary users are job applicants and students. Authenticated users own resumes and a profile. `/admin` is limited to superadmins.

## 3. Verified technology stack

Verified from `package.json`, configs, and source. Do not add frameworks or libraries without a clear reason and approval.

- Runtime: Node 22 (`.nvmrc` and README). Package manager is npm (`package-lock.json`, `.npmrc`). No Yarn or pnpm lockfile.
- App: Next.js 16.3 App Router (`src/app`), React 19, TypeScript `strict`. Path alias `@/*` → `src/*`.
- Data and auth: `@supabase/ssr` and `@supabase/supabase-js` against Supabase Auth and Postgres. Local Postgres major version in `supabase/config.toml` is 17. There is no ORM.
- Email: Resend (`src/lib/resume/email.ts`), only when `RESEND_API_KEY` is set.
- UI: Tailwind CSS 4 (`src/app/globals.css`, `@tailwindcss/postcss`), shadcn/ui `base-nova` on `@base-ui/react` (`components.json`), `class-variance-authority`, `cn`, `lucide-react`, `tw-animate-css`, `next-themes`, `sonner`. App chrome colors live in `src/app/globals.css` (`@theme inline` plus `:root` / `.dark`): purple `--primary` scale, semantic `success` / `info` / `warning` / `danger`, and dashboard metric tokens (`users`, `resumes`, `downloads`, `emails`, `created`, `duplicated`, `deleted`). Resume template palettes in `src/lib/resume/theme.ts` are document colors, not app chrome.
- Forms and validation: `react-hook-form`, `@hookform/resolvers`, Zod 3.
- Resume output: client-side `html-to-image` and `jspdf` in `src/components/pdf/generate-resume-pdf.tsx`. `date-fns` formats dates. `recharts` is used on the admin dashboard.
- Testing: Vitest (`npm test`). Tests live next to source as `src/**/*.test.ts`. Playwright E2E: `npm run test:e2e` in `e2e/` (see `e2e/README.md`). There is no component test setup.

## 4. Architecture

```
src/app/                 routes, layouts, and route handlers
src/components/ui/       shadcn primitives
src/components/<area>/   feature UI (auth, dashboard, editor, profile, resume, pdf, admin, landing)
src/lib/<domain>/        schemas, server actions, Supabase helpers, resume model
src/proxy.ts             session refresh and route guards
supabase/migrations/     SQL migrations
supabase/seed.sql        local seed
supabase/config.toml     local Supabase config
scripts/                 one-off local scripts, not npm scripts
```

There is no `src/hooks` directory. `components.json` aliases `hooks` to `@/hooks`; do not create that folder unless a hook is actually shared.

Routes:

- Public: `/`, `/privacy`, `/login`, `/register`, `/forgot-password`, `/reset-password`, `/auth/*`
- Signed-in: `/dashboard`, `/profile`, `/resumes/[id]/edit`, `/resumes/[id]/preview`
- Superadmin: `/admin`

Server Components and route handlers call `createClient()` from `@/lib/supabase/server`. Client Components call `createClient()` from `@/lib/supabase/client`. Keep those two modules separate.

Mutations live in `"use server"` modules (`src/lib/resume/actions.ts`, `src/lib/profile/actions.ts`, `src/lib/resume/email.ts`). They authenticate with `supabase.auth.getClaims()`, scope queries with the user id, validate with Zod, and return `{ error: string | null }` or `redirect()`. Revalidate the affected paths after writes.

`src/proxy.ts` delegates to `updateSession` in `src/lib/supabase/proxy.ts`. Unauthenticated users are sent to `/login?next=`. Signed-in users are sent from login/register to `/dashboard`. `/admin` also checks `isSuperAdmin`. A new public route must be added to `isPublicPath` or it will require login.

Resume templates are three families (`classic`, `modern`, `minimal`) with variant ids in `TEMPLATE_VARIANTS` (`src/lib/resume/schema.ts`). The database check allows `classic|modern|minimal` plus an optional `-[a-z0-9]+` suffix. Rendering switches on family in `ResumePreview`, then `resolveTheme`. Add a variant in the schema, theme, and the matching template component together.

## 5. Coding standards

- Match the file you edit. App code uses double quotes, semicolons, and `@/` imports. Many `src/components/ui/*` files are shadcn output and omit semicolons. Do not reformat unrelated UI primitives.
- Files are kebab-case. Components are PascalCase functions. Database columns and Supabase fields are snake_case. Form and action payloads in TypeScript are camelCase; map them at the server-action boundary.
- Put imports at the top of the file. The PDF helper dynamically imports `html-to-image` and `jspdf` inside the function; leave that pattern in place.
- In a `switch` over a discriminated union or enum, use a `never` check in the default arm.
- Reuse `src/components/ui`, resume helpers in `src/components/resume/shared.tsx`, and existing Zod schemas before adding new ones. Auth and profile forms use `useForm` plus `zodResolver`.
- Keep changes small. Do not refactor unrelated code.
- Server actions that change resume content must `safeParse` with `resumeContentSchema` (see `updateResume`). Profile writes use `profileSchema`.
- Template ids must stay inside `isTemplateId` and the SQL check constraint.
- Include loading, error, and empty states when a screen already has that pattern. Keep layouts responsive. Pages use a skip link and `<main id="main-content">`.

## 6. Database and API

Schema changes are SQL migrations in `supabase/migrations/`, timestamped like the existing files. Inspect current tables and policies before writing SQL.

Tables in use: `profiles`, `resumes`, `resume_events`. Storage bucket: `resume-photos` (public read of objects, 2MB, jpeg/png/webp). Upload paths are prefixed with the user id (`storage.foldername(name)[1] = auth.jwt()->>'sub'`).

Row Level Security is enabled. Policies restrict profiles, resumes, events, and photo objects to the owning user. `private` holds security-definer helpers and is not granted to `anon` or `authenticated`. New `security definer` functions must set `search_path = ''` and check authorization inside the function. `admin_dashboard()` raises `42501` unless `private.is_superadmin()` is true. `get_public_stats()` is executable by `anon` and `authenticated`; do not widen it to row-level data.

Grants are explicit (`grant select, update on public.profiles`, and so on). Do not rely on a service-role key. None is in `.env.example` or the app code.

Checked-in types are `src/lib/supabase/database.types.ts`. There is no npm script that regenerates them. After a schema change, update this file so it matches the migration. Ask before applying migrations to a remote project or changing production data.

`scripts/seed-multipage-resumes.mts` signs in as the dev user and deletes matching sample resumes before inserting. It is not an npm script. Do not run it against production.

## 7. Security

- Never commit `.env` or other local env files, keys, or tokens. `.gitignore` ignores `.env*` except `.env.example`. For local dev, copy `.env.example` to `.env`. Change `.env.example` only when a new variable is required, and use placeholders.
- Server-only secrets: `RESEND_API_KEY`, `SUPERADMIN_EMAILS`. Do not prefix them with `NEXT_PUBLIC_`.
- Local seed credentials in `supabase/seed.sql` are for development only; do not copy them into docs, logs, or committed env files beyond what `.env.example` already documents.
- Do not commit real account passwords in `supabase/seed.sql`. `supabase db reset` runs that file as SQL and cannot read environment variables. Local admin access should use `SUPERADMIN_EMAILS` or `app_metadata.role` on the local dev user. The current seed still embeds a cloud-linked superadmin password; do not copy it into docs, logs, or new files.
- Do not log passwords, tokens, or raw PDF payloads.
- Enforce auth in server actions and route handlers. RLS is the backstop, not a reason to skip the user-id filter.
- Superadmin access is `app_metadata.role = "superadmin"` or an email in `SUPERADMIN_EMAILS` (`src/lib/admin/auth.ts`). Do not gate `/admin` only in the client.
- Treat request input, including auth `next` and email HTML, as untrusted. Validate with Zod on the server.
- Ask before changing auth, RLS, storage policies, grants, or admin RPCs.

## 8. Commands

Scripts in `package.json`:

- `npm install`
- `npm run dev` — Next.js dev server, http://localhost:3000
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — `eslint`
- `npm test` — `vitest run`

There is no `typecheck` script. `next.config.ts` does not set `typescript.ignoreBuildErrors`. `npm run build` is the type-check path. E2E: `npm run test:e2e`, `npm run test:e2e:ui`, `npm run test:e2e:report`. Do not invent `npm run typecheck`.

Local Supabase, from the README (requires the Supabase CLI):

- `npx supabase start`
- `npx supabase db reset` — applies migrations and `supabase/seed.sql`

No CI workflow, Prettier config, or test command exists in this repo. Do not claim a check passed unless you ran it.

## 9. Dependencies and configuration

- Read `package.json` before adding a package. Prefer dependencies already listed in section 2.
- Do not change `next.config.ts`, `eslint.config.mjs`, `tsconfig.json`, `supabase/config.toml`, or env files unless the task requires it.
- Do not overwrite local user edits.

## 10. Git

- Inspect `git status` and the current branch before editing. The repo uses `develop` and `main`. Recent commits are short sentence summaries.
- Preserve unrelated working-tree changes.
- Do not commit, push, or open a pull request unless the user asks.
- Do not discard, reset, rebase, or force-push unless the user explicitly asks. Never force-push `main` or `master`.
- Do not skip hooks.

## 11. Implementation workflow

1. Read the relevant route, action, schema, and migration before editing.
2. Make the smallest change that matches existing patterns.
3. For UI or behavior changes, run through the affected flow. There is no automated test suite to catch regressions.
4. Run `npm test` when behavior covered by unit tests changes, and add a `src/**/*.test.ts` file for new pure logic. Run `npm run lint` on code changes. Run `npm run build` when types, server actions, or routing change, if the environment can run it.
5. If a check cannot be run, say why. Never claim it passed.

Ask when a choice would change auth, data ownership, the PDF pipeline, or the public API of a server action.

## 12. Completion report

When finished, report:

- What changed and why.
- Files created or modified.
- Commands actually run and their results.
- Assumptions, limits, or checks still open.

Do not describe the work as complete while a relevant check is still failing or was not run and not explained.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
