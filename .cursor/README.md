# Cursor agents, skills, and rules (Resumely)

This project ships **custom subagents**, **skills**, and **rules** so Cursor follows Resumely’s stack and workflows. Human-oriented setup stays in [README.md](../README.md); coding-agent conventions stay in [AGENTS.md](../AGENTS.md).

## What’s what?

| Mechanism | Location | How it loads |
|-----------|----------|--------------|
| **Rules** | `.cursor/rules/*.mdc` | `resumely.mdc` is always on; `frontend-standards.mdc` applies when you edit matching UI files |
| **Subagents** | `.cursor/agents/*.md` | You **delegate** by name (chat command or “use the … subagent”) |
| **Skills** | `.cursor/skills/*/SKILL.md` | You **attach** or reference by skill **name** (`/code-review`, “use e2e-testing skill”) |

Subagents are **roles** (architect, backend, QA). Skills are **repeatable workflows** (review checklist, E2E authoring). Rules are **always-on constraints** for the default agent.

---

## How to invoke in Cursor

### Subagents

In **Agent** chat, use the subagent’s **`name`** (from the table below):

```text
Use the senior-backend-engineer subagent to add RLS for resume_events.
```

Or prefix style (if your Cursor build supports it):

```text
/senior-full-stack-engineer Implement duplicate resume from the dashboard card.
```

Subagents live in `.cursor/agents/<name>.md`. They are tuned for **Resumely** (Next.js 16, Supabase, server actions). Prefer **one primary owner** per task (e.g. backend for migrations, frontend for UI-only).

### Skills

Attach the skill from the skill picker, or reference it in the prompt:

```text
/code-review Review my staged changes before commit.
```

```text
Follow the e2e-testing skill and add a Playwright spec for the profile page.
```

Skills default to **`disable-model-invocation: true`** — they apply when you name them, not on every message.

Each skill may include **`reference.md`** for project-specific detail (read when the skill says to).

### Rules

You do not invoke rules manually. If UI work feels off-brand, confirm `frontend-standards.mdc` is active (editing `src/components/**` or `src/app/**`).

---

## Subagent roster

| Name | Use when |
|------|----------|
| `software-architect` | New features, migrations, boundaries, trade-offs, technical strategy |
| `senior-full-stack-engineer` | Default implementer — features, bugs, end-to-end shipping |
| `senior-frontend-engineer` | UI, Tailwind, a11y, templates, editor/preview UX |
| `senior-backend-engineer` | Server actions, Supabase, SQL, RLS, auth, performance |
| `application-security-engineer` | Security review, XSS/CSRF, access control, RLS policy review |
| `qa-automation-engineer` | Vitest, Playwright, UAT, regression, test reports |
| `web-performance-seo-engineer` | Lighthouse, Core Web Vitals, metadata, indexing, bundle size |
| `technical-documentation-specialist` | AGENTS.md, README, changelogs, feature/API-style docs |
| `senior-code-reviewer` | Independent pre-merge review (findings only unless you ask for fixes) |

### Suggested flows

**New feature**

1. `software-architect` — options and plan (optional for small work).
2. `senior-full-stack-engineer` or split `senior-frontend-engineer` + `senior-backend-engineer`.
3. `qa-automation-engineer` — unit/E2E coverage.
4. `senior-code-reviewer` or `code-review` skill before merge.
5. Auth/RLS changes → `application-security-engineer`.

**Bug fix**

1. `senior-full-stack-engineer` (or domain specialist).
2. `qa-automation-engineer` — regression test if appropriate.

**Docs-only**

1. `technical-documentation-specialist`.

---

## Skills roster

| Name | Purpose | Extra files |
|------|---------|-------------|
| `code-review` | Six-step review + severity-rated report | [reference.md](skills/code-review/reference.md) |
| `e2e-testing` | Playwright specs in `e2e/`, locators, auth/skip patterns | [reference.md](skills/e2e-testing/reference.md) |

### Commands tied to skills

| Skill | Typical commands |
|-------|------------------|
| `code-review` | (read-only) `git diff`, `npm test`, `npm run lint`, `npm run build` as needed |
| `e2e-testing` | `npm run test:e2e`, `npm run test:e2e:ui`, `npx playwright install chromium` |

See [e2e/README.md](../e2e/README.md) for Supabase and dev-login prerequisites.

---

## Rules roster

| File | Scope |
|------|--------|
| [rules/resumely.mdc](rules/resumely.mdc) | Always apply — stack, paths, server actions, verify commands |
| [rules/frontend-standards.mdc](rules/frontend-standards.mdc) | `src/components/**/*.tsx`, `src/app/**/*.tsx`, `src/app/**/*.css` |

---

## Tips

1. **AGENTS.md wins over memory** — subagents are aligned to it; update AGENTS when stack or commands change.
2. **Do not duplicate roles** — e.g. use `senior-code-reviewer` for review, not the full-stack engineer, unless you want implementation in the same turn.
3. **Security** — `application-security-engineer` for depth; `code-review` skill still has a security step for routine PRs.
4. **Commit / push / PR** — only when you explicitly ask; subagents do not override that.
5. **Version control** — commit `.cursor/agents`, `.cursor/skills`, and `.cursor/rules` so the team shares the same setup.

---

## File layout

```text
.cursor/
  README.md                 ← this guide
  agents/
    software-architect.md
    senior-full-stack-engineer.md
    …
  skills/
    code-review/
      SKILL.md
      reference.md
    e2e-testing/
      SKILL.md
      reference.md
  rules/
    resumely.mdc
    frontend-standards.mdc
```

---

## Maintenance

When you add a subagent or skill:

1. Add the file under `.cursor/agents` or `.cursor/skills`.
2. Update **this README** (tables above).
3. If behavior affects contributors, update **AGENTS.md** §8 (commands) or architecture as needed.

For questions about Cursor product behavior (subagent UI, skill picker), see Cursor docs or ask in chat with the **cursor-guide** subagent if available.