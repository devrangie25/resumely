# Hosted Supabase setup (staging + production)

Use **two** Supabase projects for Resumely:

| Tier | Vercel environment | Suggested project name | Site URL (auth) |
| --- | --- | --- | --- |
| Staging | Preview | `resumely-staging` (or existing dev ref) | `https://staging.getresumely.app` |
| Production | Production | `resumely-prod` | `https://getresumely.app` |

## 1. Create / link projects

```bash
supabase login
supabase projects list
supabase link --project-ref <staging-ref>
supabase db push
```

Repeat `link` + `db push` for the production project (use a separate link; only one `supabase/config.toml` link at a time, or use `--project-ref` per command).

Do **not** run `scripts/seed-multipage-resumes.mts` against production.

## 2. Authentication → URL configuration

On **each** project, under **Authentication → URL configuration**:

**Redirect URLs** (add all):

- `http://localhost:3000/auth/callback`
- `http://127.0.0.1:3000/auth/callback`
- `https://staging.getresumely.app/auth/callback`
- `https://getresumely.app/auth/callback`

**Site URL**

- Staging project: `https://staging.getresumely.app`
- Production project: `https://getresumely.app`

## 3. OAuth providers

For Google and GitHub, set each provider’s callback to:

`https://<project-ref>.supabase.co/auth/v1/callback`

Use the **staging** ref in the OAuth app when testing Preview, or register both refs if one OAuth app serves both Supabase projects.

## 4. Vercel env keys

Copy publishable URL and key into gitignored tier files (see [vercel-env.template.env](./vercel-env.template.env)) and run [scripts/sync-vercel-env.mts](../scripts/sync-vercel-env.mts).

After creating a dedicated production Supabase project, update `.env.vercel.production` and re-sync Production variables on Vercel.