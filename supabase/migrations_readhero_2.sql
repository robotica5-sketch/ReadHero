-- ReadHero 2.0: biblioteca, avance por historia y modalidad de lector.
-- Ejecutar una sola vez en Supabase > SQL Editor. No elimina cuentas ni progreso existente.

alter table public.profiles
  add column if not exists reader_mode text not null default 'student';

alter table public.profiles
  drop constraint if exists profiles_reader_mode_check;
alter table public.profiles
  add constraint profiles_reader_mode_check
  check (reader_mode in ('student','free'));

-- Los lectores libres no pertenecen a un grado escolar.
alter table public.profiles
  drop constraint if exists profiles_school_grade_check;
alter table public.profiles
  add constraint profiles_school_grade_check
  check (
    school_grade is null
    or (education_level = 'primary' and school_grade between 1 and 6)
    or (education_level = 'secondary' and school_grade between 1 and 5)
  );

create table if not exists public.student_story_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  story_slug text not null,
  last_chapter integer not null default 1 check (last_chapter > 0),
  completed_chapters integer[] not null default '{}',
  updated_at timestamptz not null default now(),
  primary key (user_id, story_slug)
);

create table if not exists public.grade_history (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  previous_reader_mode text,
  previous_education_level text,
  previous_school_grade smallint,
  new_reader_mode text not null,
  new_education_level text,
  new_school_grade smallint,
  changed_at timestamptz not null default now()
);

alter table public.student_story_progress enable row level security;
alter table public.grade_history enable row level security;

drop policy if exists "read own story progress or teacher" on public.student_story_progress;
create policy "read own story progress or teacher"
on public.student_story_progress for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_readhero_teacher()));

drop policy if exists "insert own story progress" on public.student_story_progress;
create policy "insert own story progress"
on public.student_story_progress for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists "update own story progress" on public.student_story_progress;
create policy "update own story progress"
on public.student_story_progress for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

drop policy if exists "read own grade history or teacher" on public.grade_history;
create policy "read own grade history or teacher"
on public.grade_history for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_readhero_teacher()));

grant select, insert, update on public.student_story_progress to authenticated;
grant select on public.grade_history to authenticated;
grant update (reader_mode, education_level, school_grade) on public.profiles to authenticated;

create or replace function public.log_readhero_grade_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.reader_mode is distinct from new.reader_mode
     or old.education_level is distinct from new.education_level
     or old.school_grade is distinct from new.school_grade then
    insert into public.grade_history (
      user_id, previous_reader_mode, previous_education_level, previous_school_grade,
      new_reader_mode, new_education_level, new_school_grade
    ) values (
      new.id, old.reader_mode, old.education_level, old.school_grade,
      new.reader_mode, new.education_level, new.school_grade
    );
  end if;
  return new;
end;
$$;

drop trigger if exists readhero_grade_change_log on public.profiles;
create trigger readhero_grade_change_log
after update on public.profiles
for each row execute procedure public.log_readhero_grade_change();

-- Índice útil para el panel docente.
create index if not exists student_story_progress_user_updated_idx
on public.student_story_progress(user_id, updated_at desc);
