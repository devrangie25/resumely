---
name: code-review
description: A comprehensive code review workflow for reviewing code quality, correctness, security, performance, accessibility, and maintainability in Resumely.
disable-model-invocation: true
---

# Code Review Workflow

## 1. Understand the changes
- Inspect git diff.
- Understand the feature requirements.
- Read AGENTS.md.
- Inspect affected files and dependencies.

## 2. Review correctness
- Identify potential bugs.
- Check edge cases.
- Verify error handling.
- Check TypeScript types.

## 3. Review architecture
- Check Next.js best practices.
- Review Server and Client Components.
- Check component responsibilities.
- Identify unnecessary complexity.

## 4. Review security
- Check authentication and authorization.
- Inspect Supabase RLS.
- Identify exposed secrets.
- Check input validation.

## 5. Review quality
- Check performance.
- Check accessibility.
- Check maintainability.
- Identify missing tests.

## 6. Generate review report

Classify findings:
- Critical
- High
- Medium
- Low
- Informational

For each finding include:
- File and line number.
- Description.
- Potential impact.
- Recommended solution.

Never report hypothetical issues as confirmed defects.