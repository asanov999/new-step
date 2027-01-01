-- Run in the Supabase SQL editor for your own project.
create table if not exists public.newstep_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb
    check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 100000),
  updated_at timestamptz not null default now()
);
alter table public.newstep_progress enable row level security;
revoke all on public.newstep_progress from anon;
grant select, insert, update on public.newstep_progress to authenticated;
drop policy if exists own_select on public.newstep_progress;
drop policy if exists own_insert on public.newstep_progress;
drop policy if exists own_update on public.newstep_progress;
create policy own_select on public.newstep_progress for select to authenticated using (auth.uid() = user_id);
create policy own_insert on public.newstep_progress for insert to authenticated with check (auth.uid() = user_id);
create policy own_update on public.newstep_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
