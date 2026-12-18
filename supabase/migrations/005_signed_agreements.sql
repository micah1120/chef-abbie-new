create table if not exists signed_agreements (
  id uuid primary key default gen_random_uuid(),
  booking_request_id uuid references booking_requests (id) on delete set null,
  tier text not null
    check (tier in ('couple', 'intimate', 'small')),
  guest_count int not null,
  signer_name text not null,
  signer_email text not null,
  event_date date,
  service_subtotal_usd int not null,
  deposit_usd int not null,
  signature_data_url text not null,
  signed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists signed_agreements_email_idx
  on signed_agreements (lower(signer_email));

create index if not exists signed_agreements_booking_idx
  on signed_agreements (booking_request_id);

create index if not exists signed_agreements_signed_at_idx
  on signed_agreements (signed_at desc);

alter table signed_agreements enable row level security;

grant select, insert, update, delete on table public.signed_agreements to service_role;