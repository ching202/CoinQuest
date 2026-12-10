-- LOCAL SYNTHETIC TEST ENVIRONMENT ONLY. Not a reconstruction of hosted access rules.
-- user_quests and savings_goals follow the captured DDL; other tables use the
-- columns consumed by App.jsx. Never deploy this fixture schema to the hosted project.
create table public.profiles (
  id uuid primary key default gen_random_uuid(), username text, email text unique,
  xp integer default 0, level integer default 1, created_at timestamp default now()
);
create table public.quests (
  id uuid primary key default gen_random_uuid(), title text, description text,
  xp_reward integer, created_at timestamp default now()
);
create table public.transactions (
  id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id),
  type text, category text, description text, amount numeric(10,2), created_at timestamp default now()
);
create table public.achievements (
  id uuid primary key default gen_random_uuid(), name text, description text,
  badge_icon text, xp_required integer, created_at timestamp default now()
);
create table public.savings_goals (
  id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id) on delete cascade,
  goal_name text not null, target_amount numeric(10,2) not null,
  current_amount numeric(10,2) default 0, created_at timestamp default now()
);
create table public.user_quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  quest_id uuid references public.quests(id) on delete cascade,
  completed boolean default false, completed_at timestamp
);

-- The app currently has no login and uses profiles[0]. These policies expose
-- only disposable local fixtures; they are not production authorization rules.
create schema local_test;
create table local_test.environment (name text primary key);
insert into local_test.environment values ('coinquest-local-final-disposable');
alter table public.profiles enable row level security;
alter table public.quests enable row level security;
alter table public.transactions enable row level security;
alter table public.savings_goals enable row level security;
alter table public.achievements enable row level security;
alter table public.user_quests enable row level security;
grant usage on schema public to anon;
grant select on public.profiles, public.quests, public.transactions,
  public.savings_goals, public.achievements, public.user_quests to anon;
create policy local_read on public.profiles for select to anon using (true);
create policy local_read on public.quests for select to anon using (true);
create policy local_read on public.transactions for select to anon using (true);
create policy local_read on public.savings_goals for select to anon using (true);
create policy local_read on public.achievements for select to anon using (true);
create policy local_read on public.user_quests for select to anon using (true);
grant update (xp, level) on public.profiles to anon;
create policy local_reward on public.profiles for update to anon
  using (id = '00000000-0000-4000-8000-000000000001')
  with check (id = '00000000-0000-4000-8000-000000000001');
grant insert (user_id, quest_id, completed, completed_at),
  update (completed, completed_at) on public.user_quests to anon;
create policy local_complete_insert on public.user_quests for insert to anon
  with check (user_id = '00000000-0000-4000-8000-000000000001');
create policy local_complete_update on public.user_quests for update to anon
  using (user_id = '00000000-0000-4000-8000-000000000001')
  with check (user_id = '00000000-0000-4000-8000-000000000001');
-- SELECT FOR SHARE in the original function needs UPDATE privilege on a column;
-- no UPDATE policy exists, so this does not permit quest changes through the API.
grant update (id) on public.quests to anon;
create policy local_quest_lock on public.quests for update to anon
  using (true) with check (false);
