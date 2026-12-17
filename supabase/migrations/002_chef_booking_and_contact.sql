-- Chef Abbie site: booking modal + richer contact submissions

create table if not exists booking_requests (
  id uuid primary key default gen_random_uuid(),
  party_size text not null
    check (party_size in ('couple', 'intimate', 'small')),
  event_date date not null,
  event_time time not null,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  notes text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'confirmed', 'declined', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists booking_requests_created_idx
  on booking_requests (created_at desc);

alter table booking_requests enable row level security;

-- Optional phone on contact form (first + last name stored in `name`)
alter table contact_submissions
  add column if not exists phone text;