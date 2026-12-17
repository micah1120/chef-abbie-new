create table if not exists newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  constraint newsletter_signups_email_unique unique (email)
);

create index if not exists newsletter_signups_created_idx
  on newsletter_signups (created_at desc);

alter table newsletter_signups enable row level security;

grant select, insert, update, delete on table public.newsletter_signups to service_role;