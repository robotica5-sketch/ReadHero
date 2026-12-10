-- ReadHero: esquema inicial para piloto escolar.
-- Ejecutar en Supabase > SQL Editor con el rol postgres.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  username text not null unique,
  role text not null default 'student' check (role in ('student','teacher')),
  last_seen_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.student_progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  xp integer not null default 0 check (xp >= 0),
  gems integer not null default 0 check (gems >= 0),
  hearts integer not null default 5 check (hearts between 0 and 5),
  streak integer not null default 0 check (streak >= 0),
  completed text[] not null default '{}',
  unlocked integer not null default 1 check (unlocked between 1 and 5),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_readhero_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_username text;
  v_name text;
begin
  v_username := lower(coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)));
  v_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), v_username);
  insert into public.profiles (id, full_name, username, role)
  values (new.id, v_name, v_username, 'student');
  insert into public.student_progress (user_id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_readhero on auth.users;
create trigger on_auth_user_created_readhero
after insert on auth.users
for each row execute procedure public.handle_new_readhero_user();

create or replace function public.is_readhero_teacher()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'teacher'
  );
$$;

create or replace function public.touch_my_readhero_profile()
returns void
language sql
security definer
set search_path = ''
as $$
  update public.profiles set last_seen_at = now() where id = (select auth.uid());
$$;

grant execute on function public.is_readhero_teacher() to authenticated;
grant execute on function public.touch_my_readhero_profile() to authenticated;
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select, insert, update on public.student_progress to authenticated;

alter table public.profiles enable row level security;
alter table public.student_progress enable row level security;

drop policy if exists "read own profile or students as teacher" on public.profiles;
create policy "read own profile or students as teacher"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.is_readhero_teacher()) and role = 'student');

drop policy if exists "update own display name" on public.profiles;
create policy "update own display name"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

drop policy if exists "read own progress or all as teacher" on public.student_progress;
create policy "read own progress or all as teacher"
on public.student_progress for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_readhero_teacher()));

drop policy if exists "insert own progress" on public.student_progress;
create policy "insert own progress"
on public.student_progress for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists "update own progress" on public.student_progress;
create policy "update own progress"
on public.student_progress for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

-- IMPORTANTE: el registro público siempre crea estudiantes.
-- Para convertir una cuenta previamente creada en docente, ejecutar
-- manualmente en SQL Editor después de crear esa cuenta desde ReadHero:
-- update public.profiles set role = 'teacher' where username = 'usuario_docente';
