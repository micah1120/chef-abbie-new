# Supabase

## Chef Abbie tables

| Table | Purpose |
| ----- | ------- |
| `contact_submissions` | Contact page messages (`name`, `email`, `message`, optional `phone`) |
| `booking_requests` | Book Chef modal (`party_size`, `event_date`, `event_time`, guest contact, `notes`, `status`) |
| `newsletter_signups` | Newsletter email captures |

Writes go through Vercel server routes (`/api/submit-contact`, `/api/submit-booking`, `/api/submit-newsletter`) with the **service role**. RLS is on; no public insert policies — do not expose the service role to the browser.

After a row is saved, the API can email **`chef@chefabbie.com`** (override with `FORMS_INBOX_EMAIL`) when `RESEND_API_KEY` is set. Verify `chefabbie.com` in Resend for `RESEND_FROM_EMAIL`.

## Bootstrap a new client app

1. Create a project (dev: your account; production: **client’s** account). Suggested name: `chef-abbie` or `chef-abbie-dev`.
2. Open **SQL Editor** and run migrations in order under `migrations/` (`001_*`, then `002_*`).
3. Copy keys into `.env.local` and Vercel (Production + Preview).

## Environment variables

| Variable | Where |
| -------- | ----- |
| `VITE_SUPABASE_URL` | Browser — optional auth / client reads |
| `VITE_SUPABASE_ANON_KEY` | Browser |
| `SUPABASE_URL` | Server API (same URL) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server API only — never prefix with `VITE_` |

Without server keys, `/api/*` returns **503** and the UI can stay in demo mode.

Optional: [Supabase CLI](https://supabase.com/docs/guides/cli) for local Postgres — see `docs/DATABASE.md`.