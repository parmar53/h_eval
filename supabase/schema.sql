-- CoTherapy Eval — Session Notes starter schema
-- Run this in your Supabase project's SQL editor after creating the project.

-- Profiles table, one row per auth.users entry, carries role + assignment.
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('clinician', 'client')),
  display_name text not null
);

-- Clients table — each client is linked to exactly one clinician.
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  clinician_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Session notes — this is what you'll be adding RLS and the read/write flow for.
-- No RLS policies exist yet. No foreign key relationship to clients has been
-- added yet either — that's part of the task.
create table if not exists session_notes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid, -- intentionally left unconstrained — add the relationship as part of the task
  content text,
  created_at timestamptz not null default now()
);

-- RLS is NOT enabled on any table yet. That's the task.

-- ── Seed data ──
-- After creating two users via Supabase Auth (one clinician, one client — see README),
-- replace the placeholder UUIDs below with their real auth.users IDs and run this.

-- insert into profiles (id, role, display_name) values
--   ('<clinician-auth-uid>', 'clinician', 'Dr. Sample Clinician'),
--   ('<client-auth-uid>', 'client', 'Sample Client');

-- insert into clients (profile_id, clinician_id) values
--   ('<client-auth-uid>', '<clinician-auth-uid>');
