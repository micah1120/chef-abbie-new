# Database workflow (client projects)

**Do not** build on SQLite or another local database and “migrate to Supabase” at launch. You’ll fight schema drift and rewrite queries.

Use **one Postgres schema** from day one, via Supabase, in three phases:

| Phase | Where data lives | When |
| ----- | ---------------- | ---- |
| **1 — UI only** | No DB; forms show success and optionally save to `sessionStorage` | First days of front-end work |
| **2 — Dev database** | Supabase **local** (`supabase start`) *or* a free **dev** project on supabase.com | When you wire `/api/*` routes |
| **3 — Launch** | **Client’s** Supabase project (new org/project in their account) | Handoff |

## What “migrate at launch” really means

You are not converting database engines. You:

1. Keep SQL in `supabase/migrations/` in the repo.
2. Run the same migrations on the **client’s** Supabase project (SQL Editor or `supabase db push`).
3. Point Vercel env vars at the **client** URL + keys.
4. Rotate away from your dev project keys (never ship your studio service role to a client).

## Local options (pick one)

### A — Supabase CLI (closest to production)

Requires [Docker](https://docs.docker.com/get-docker/).

```bash
npx supabase init   # once per repo, if config not committed yet
npx supabase start
```

Use the local URL and keys printed in the terminal for `.env.local` and `vercel dev`. Apply migrations with `supabase db reset` or `supabase migration up`.

### B — Cloud dev project (simplest for front-end-first)

1. Create a throwaway project at [supabase.com](https://supabase.com) (e.g. `acme-cafe-dev`).
2. Run `supabase/migrations/*.sql` in the SQL Editor.
3. Use those keys locally and on Vercel **Preview**.
4. At launch, create the **client** project, run the **same** migration files, set Production env on Vercel.

### C — No Supabase yet

Leave server env unset. `/api/submit-contact` returns **503**; the contact form still works in **demo mode** (toast only). Add keys when the schema is ready — no code rewrite.

## Files in this template

- `supabase/migrations/001_app_bootstrap.sql` — starter table(s); add new numbered migrations, don’t edit old ones in production.
- `api/lib/supabaseAdmin.ts` — server-only client (service role).
- `api/submit-contact.ts` — example write path.

## Client handoff checklist

- [ ] Client creates Supabase project in **their** account  
- [ ] Run all migrations from this repo  
- [ ] `VITE_SUPABASE_*` on Vercel (browser)  
- [ ] `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` on Vercel (server only)  
- [ ] Disable or restrict service role; enable RLS policies if you add client-side reads  
- [ ] Remove studio dev keys from client Production

See `supabase/README.md` for env var names.