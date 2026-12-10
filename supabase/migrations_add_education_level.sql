-- Ejecutar UNA SOLA VEZ en Supabase > SQL Editor.
-- Agrega el nivel educativo y el grado/año sin borrar cuentas ni progreso.

alter table public.profiles
  add column if not exists education_level text,
  add column if not exists school_grade smallint;

alter table public.profiles
  drop constraint if exists profiles_education_level_check;
alter table public.profiles
  add constraint profiles_education_level_check
  check (education_level is null or education_level in ('primary', 'secondary'));

alter table public.profiles
  drop constraint if exists profiles_school_grade_check;
alter table public.profiles
  add constraint profiles_school_grade_check
  check (
    school_grade is null
    or (education_level = 'primary' and school_grade between 1 and 6)
    or (education_level = 'secondary' and school_grade between 1 and 5)
  );

-- Las cuentas creadas antes de esta actualización conservan sus datos;
-- el docente podrá identificarlas como "Sin definir" hasta actualizarlas.

-- Actualiza el trigger para guardar nivel y grado al crear cada cuenta.
create or replace function public.handle_new_readhero_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_username text;
  v_name text;
  v_level text;
  v_grade smallint;
begin
  v_username := lower(coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)));
  v_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), v_username);
  v_level := nullif(new.raw_user_meta_data ->> 'education_level', '');
  v_grade := nullif(new.raw_user_meta_data ->> 'school_grade', '')::smallint;

  insert into public.profiles (id, full_name, username, role, education_level, school_grade)
  values (new.id, v_name, v_username, 'student', v_level, v_grade);
  insert into public.student_progress (user_id) values (new.id);
  return new;
end;
$$;
