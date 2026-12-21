# Pages template gallery — issue status (22 variants)

Generated: 2026-12-21T11:49:20.652Z
Account: pages@resumely.local

## What we fixed (code changes)

| Issue | Root cause | Fix | Result |
|-------|------------|-----|--------|
| Orphan section headings (title on one page, body on the next) | Pagination moved content blocks but not `h2`/`h3` | `keepHeadingsWithFirstContent`, `preventOrphanLastLeaf`, post-pass after spacing trim in `page-breaks.ts` | **Fixed** — no template flags orphan headings in audit |
| Section heading split across page break (e.g. Minimal Split) | Heading not treated as atomic | `keepHeadingsOnOnePage` | **Fixed** |
| Lone certification/award line on mostly blank last page | Last list item pushed alone | `preventOrphanLastLeaf` (pull-up when it fits) | **Fixed** |
| Modern page 2+ solid empty sidebar column | Sidebar background painted for all pages | Limit sidebar gradient to pages that contain sidebar content | **Fixed** (paint); grid column width on continuation pages unchanged |
| Classic/Minimal horizontal overflow heuristic | Long titles/contacts wider than sheet | `min-w-0`, `break-words`, `overflow-x-hidden` on sheet | **Fixed** — overflow heuristic clear on all 22 |
| Preview ≠ PDF page count | — | Same `paginateResume` path (unchanged) | **Still OK** — all 22 match |

## Per-template status (automated re-audit)

Checks: preview overflow, orphan headings, PDF page count vs preview, modern sidebar heuristic.

| Template | Pages | Status | Remaining notes |
|----------|------:|--------|-----------------|
| `classic` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `classic-navy` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `classic-executive` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `classic-academic` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `classic-burgundy` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `classic-gold` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `modern` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `modern-navy` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `modern-emerald` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `modern-sunset` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `modern-coral` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `modern-indigo` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `modern-banner` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `modern-mist` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `minimal` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `minimal-serif` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `minimal-split` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `minimal-accent` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `minimal-mint` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `minimal-coral` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |
| `minimal-navy` | 3 | ⚠️ Review | Long document (3 pages); verify breaks/spacing |
| `minimal-sand` | 2 | ✅ Fixed | No layout flags; spot-check PNG/PDF optional |

## Totals

- **Fixed (no flags):** 15
- **Review (informational):** 7
- **Open:** 0

## Artifacts

- Per template: `test-results/pages-gallery/{templateId}/preview.png`, `download.pdf`
- E2E summary: `test-results/pages-gallery/report.md`