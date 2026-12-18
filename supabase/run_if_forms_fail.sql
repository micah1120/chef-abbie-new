-- Run in Supabase → SQL Editor (contact + booking forms)

grant usage on schema public to service_role;

grant select, insert, update, delete on table public.contact_submissions to service_role;
grant select, insert, update, delete on table public.booking_requests to service_role;

grant usage, select on all sequences in schema public to service_role;

-- Newsletter: run supabase/migrations/004_newsletter_signups.sql first, then:
-- grant select, insert, update, delete on table public.newsletter_signups to service_role;

-- Signed agreements: run supabase/migrations/005_signed_agreements.sql first, then:
-- grant select, insert, update, delete on table public.signed_agreements to service_role;