# Vercel deployment

This app deploys from [GitHub](https://github.com/devrangie25/resumely) via the Vercel project **resumely**.

## Branch and domain mapping

| Git branch | Vercel target | Domain | `APP_ENV` | `NEXT_PUBLIC_SITE_URL` |
| --- | --- | --- | --- | --- |
| `main` | Production | `getresumely.app` | `prod` | `https://getresumely.app` |
| `develop` | Preview (branch domain) | `staging.getresumely.app` | `staging` | `https://staging.getresumely.app` |

### When Vercel auto-builds

Git pushes still reach Vercel for every branch, but **[vercel.json](../vercel.json)** sets `ignoreCommand` to [scripts/vercel-should-build.sh](../scripts/vercel-should-build.sh). Only these run a deployment build:

| Trigger | Vercel target | Updates |
| --- | --- | --- |
| Push to `develop` (e.g. merge PR into `develop`) | Preview | `staging.getresumely.app` |
| Push to `main` (e.g. merge `develop` → `main`) | Production | `getresumely.app` |

Skipped (no build): feature branches, other branches, and **pull request** previews.

Use GitHub branch protection on `develop` and `main` if merges should be the only way code lands on those branches. If the dashboard also has an **Ignored Build Step**, leave it empty or match this script so settings do not conflict.

## Environment variables

Use two Supabase projects: **staging** keys on Preview, **production** keys on Production. See [docs/vercel-env.template.env](./vercel-env.template.env) and sync with:

```bash
npx tsx scripts/sync-vercel-env.mts preview .env.vercel.preview
npx tsx scripts/sync-vercel-env.mts production .env.vercel.production
```

Required keys match [`.env.example`](../.env.example). Redeploy after changing `NEXT_PUBLIC_*` values.

## DNS (Cloudflare)

Domains use Cloudflare nameservers. In Cloudflare DNS for `getresumely.app`:

| Type | Name | Content | Proxy |
| --- | --- | --- | --- |
| CNAME | `@` | `09da0e083a99aa2c.vercel-dns-017.com` (from Vercel verify; may change per project) | DNS only (grey cloud) |
| CNAME | `staging` | `cname.vercel-dns.com` or project-specific CNAME from `vercel domains verify staging.getresumely.app` | DNS only |

Or open the **Domain Connect** apply URL from `vercel domains verify getresumely.app` while logged into Cloudflare.

Or use **Vercel Domain Connect** from the Vercel domain settings page to apply records automatically.

Verify:

```bash
npx vercel domains verify getresumely.app
npx vercel domains verify staging.getresumely.app
```

If verify reports `certificate_missing` after DNS is correct:

```bash
npx vercel certs issue staging.getresumely.app
npx vercel domains verify staging.getresumely.app
```

### Staging domain → `develop` branch

In Vercel: **resumely** → **Settings** → **Domains** → `staging.getresumely.app` → set **Git Branch** to `develop` and save. That keeps the hostname on the latest Preview deployment from `develop` (do not use Production for staging).

Until that is set, the domain can return `DEPLOYMENT_NOT_FOUND` even when DNS and SSL are valid.

## Supabase (each hosted project)

1. Apply migrations: `supabase link --project-ref <ref>` then `supabase db push` (see [AGENTS.md](../AGENTS.md); ask before production data changes).
2. Configure auth URLs per [authentication.md](./authentication.md).

## Local CLI link

```bash
npx vercel link --yes --project resumely
```

`.vercel/` is gitignored.

## Node.js

Production builds use Node **22** (see [`.nvmrc`](../.nvmrc)).

## Supabase projects

Use **separate** staging and production Supabase projects. See [supabase-hosted-setup.md](./supabase-hosted-setup.md).

After creating a production project, update `.env.vercel.production` and re-run the production sync command. Until then, replace Production `NEXT_PUBLIC_SUPABASE_*` values in the Vercel dashboard.