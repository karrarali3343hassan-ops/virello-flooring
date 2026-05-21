-- Create contacts table for the contact form
create table if not exists public.contacts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text,
  phone text,
  service text,
  message text not null,
  created_at timestamp with time zone default now()
);

-- Enable row level security
alter table public.contacts enable row level security;

-- Allow anyone (anon + authenticated) to submit the contact form
create policy "Anyone can insert contacts"
  on public.contacts
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated users (admin) can read submissions
create policy "Authenticated users can read contacts"
  on public.contacts
  for select
  to authenticated
  using (true);
