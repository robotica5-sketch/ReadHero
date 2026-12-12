-- ReadHero: persistencia de respuestas y recuperación de cuestionarios.
-- Ejecutar UNA SOLA VEZ en Supabase > SQL Editor.
-- No elimina ni modifica el progreso lector existente.

create table if not exists public.student_quiz_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  story_slug text not null,
  chapter_number integer not null check (chapter_number > 0),
  answers jsonb not null default '[]'::jsonb,
  current_question integer not null default 1 check (current_question > 0),
  is_checked boolean not null default false,
  score integer,
  completed boolean not null default false,
  checked_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint student_quiz_progress_pk primary key (user_id, story_slug, chapter_number),
  constraint student_quiz_progress_answers_array check (jsonb_typeof(answers) = 'array'),
  constraint student_quiz_progress_score_nonnegative check (score is null or score >= 0)
);

alter table public.student_quiz_progress enable row level security;

-- Un estudiante solo puede consultar su propio progreso.
drop policy if exists "read own quiz progress or teacher" on public.student_quiz_progress;
create policy "read own quiz progress or teacher"
on public.student_quiz_progress for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_readhero_teacher()));

-- El estudiante solo puede insertar/actualizar sus propios registros.
drop policy if exists "insert own quiz progress" on public.student_quiz_progress;
create policy "insert own quiz progress"
on public.student_quiz_progress for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists "update own quiz progress" on public.student_quiz_progress;
create policy "update own quiz progress"
on public.student_quiz_progress for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

grant select, insert, update on public.student_quiz_progress to authenticated;

create index if not exists student_quiz_progress_user_updated_idx
on public.student_quiz_progress(user_id, updated_at desc);

-- No se concede DELETE: el progreso queda preservado salvo intervención administrativa.
