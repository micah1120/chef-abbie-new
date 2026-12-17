-- Server API uses the service role (secret key). Tables need explicit GRANTs on many projects.

grant usage on schema public to service_role;

grant select, insert, update, delete on table public.contact_submissions to service_role;
grant select, insert, update, delete on table public.booking_requests to service_role;
-- newsletter_signups grants are in 004_newsletter_signups.sql (table created there)

grant usage, select on all sequences in schema public to service_role;