# Supabase

## Bootstrap a new client app

1. Create a project (dev: your account; production: **client’s** account).
2. Open **SQL Editor** and run migrations in order under `migrations/`.
3. Copy keys into `.env.local` and Vercel.

## Environment variables

| Variable | Where |
| -------- | ----- |
| `VITE_SUPABASE_URL` | Browser — optional auth / client reads |
| `VITE_SUPABASE_ANON_KEY` | Browser |
| `SUPABASE_URL` | Server API (same URL) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server API only — never prefix with `VITE_` |

Without server keys, `/api/*` returns **503** and the UI can stay in demo mode.

Optional: [Supabase CLI](https://supabase.com/docs/guides/cli) for local Postgres — see `docs/DATABASE.md`.