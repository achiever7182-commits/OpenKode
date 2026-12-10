-- SQL migration for OpenKodex V2 project inquiries (multi-step + brief JSON)
create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  business_email text not null,
  company text,
  country text not null,
  services text[] not null,
  site_location text,
  reference_links text,
  estimated_budget text not null,
  expected_timeline text not null,
  project_description text not null,
  brief jsonb,
  created_at timestamptz not null default now()
);

alter table public.project_inquiries enable row level security;

create policy "Service role full access"
  on public.project_inquiries
  for all
  to service_role
  using (true)
  with check (true);
