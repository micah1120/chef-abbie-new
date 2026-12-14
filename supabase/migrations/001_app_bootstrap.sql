-- Starter schema for client sites. Add 002_, 003_ migrations for new features.

create table if not exists contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists contact_submissions_created_idx
  on contact_submissions (created_at desc);

alter table contact_submissions enable row level security;

-- Server API uses the service role and bypasses RLS. Add policies if the browser reads rows.