# Template layout review (after audit E2E)

Run the audit first:

```bash
npx supabase start
npx supabase db reset
npx playwright install chromium
npm run test:e2e -- e2e/template-layout-audit.spec.ts
```

Open `test-results/template-audit/report.md` and compare each `preview.png` with `download.pdf`.

## What to compare

| Signal | Preview (`/preview`) | PDF (`Download PDF`) |
|--------|----------------------|----------------------|
| Page breaks | `Page X of Y` in UI | Page count in PDF viewer |
| Sidebars | Modern family (slate, navy, emerald, …) | Full-height sidebar color and text wrap |
| Photos | Ring / square crops | `html-to-image` may clip or blur avatars |
| Skill / language bars | Bar width vs label | Rasterized bar alignment |
| Long lists | Multipage fixtures (2–3 pages) | Orphan headings at page bottom |

## Families — typical risk areas

- **Classic** (`classic`, `classic-executive`, `classic-academic`): date columns vs bullet wrap; academic spacing on page 2+.
- **Modern** (sidebar variants): sidebar bleed on PDF; skill bars in narrow column; `modern-coral` / `modern-banner` infographic density.
- **Minimal** (`minimal-split`, `minimal-accent`): two-column balance; rail + boxed labels on small widths.

## Pass criteria for a template

1. No horizontal clipping in preview screenshot.
2. PDF page count matches preview page count.
3. PDF size &gt; 5 KB (empty or failed render guard in the spec).
4. Section headings not orphaned alone at page bottom (manual).

Templates flagged in `report.md` with **preview overflow** or **3+ pages** should be reviewed first.