-- ============================================================================
-- Supabase Backend Schema: Talkhis SPM Al-Adab wa al-Balaghah (PWA)
-- Jalankan keseluruhan skrip ini di Supabase Dashboard > SQL Editor > New Query
-- ============================================================================

-- 1. Jadual Profil Pelajar
create table if not exists public.student_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) >= 2),
  school_name text not null default '',
  form_level smallint not null default 5 check (form_level in (4, 5)),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Jadual Kemajuan Pelajar (Sync semua data localStorage + metrik Leaderboard)
create table if not exists public.student_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress_json jsonb not null default '{}'::jsonb,
  total_points integer not null default 0,
  completed_chapters_count integer not null default 0,
  mastered_flashcards_count integer not null default 0,
  quiz_total_score integer not null default 0,
  updated_at timestamptz not null default now()
);

-- Indeks untuk susunan leaderboard yang pantas
create index if not exists idx_student_progress_leaderboard
  on public.student_progress (total_points desc, updated_at asc);

-- 3. Trigger automatik untuk kemas kini updated_at
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_student_profiles_updated_at on public.student_profiles;
create trigger trg_student_profiles_updated_at
  before update on public.student_profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_student_progress_updated_at on public.student_progress;
create trigger trg_student_progress_updated_at
  before update on public.student_progress
  for each row execute function public.handle_updated_at();

-- 4. Row Level Security (RLS)
alter table public.student_profiles enable row level security;
alter table public.student_progress enable row level security;

-- Profil: semua orang boleh baca nama paparan/sekolah/tingkatan untuk leaderboard
drop policy if exists "Profiles are viewable for leaderboard" on public.student_profiles;
create policy "Profiles are viewable for leaderboard"
  on public.student_profiles for select
  using (true);

drop policy if exists "Users can insert own profile" on public.student_profiles;
create policy "Users can insert own profile"
  on public.student_profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.student_profiles;
create policy "Users can update own profile"
  on public.student_profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Kemajuan peribadi (termasuk nota conteng): HANYA pemilik boleh baca & ubah jadual penuh
drop policy if exists "Users can read own progress" on public.student_progress;
create policy "Users can read own progress"
  on public.student_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.student_progress;
create policy "Users can insert own progress"
  on public.student_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.student_progress;
create policy "Users can update own progress"
  on public.student_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Fungsi RPC selamat untuk Papan Pendahulu (TIDAK mendedahkan progress_json / nota peribadi)
create or replace function public.get_leaderboard(limit_rows integer default 50)
returns table (
  user_id uuid,
  display_name text,
  school_name text,
  form_level smallint,
  total_points integer,
  completed_chapters_count integer,
  mastered_flashcards_count integer,
  quiz_total_score integer,
  updated_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select
    p.id as user_id,
    p.display_name,
    p.school_name,
    p.form_level,
    coalesce(pr.total_points, 0) as total_points,
    coalesce(pr.completed_chapters_count, 0) as completed_chapters_count,
    coalesce(pr.mastered_flashcards_count, 0) as mastered_flashcards_count,
    coalesce(pr.quiz_total_score, 0) as quiz_total_score,
    coalesce(pr.updated_at, p.updated_at) as updated_at
  from public.student_profiles p
  left join public.student_progress pr on pr.user_id = p.id
  order by coalesce(pr.total_points, 0) desc, coalesce(pr.updated_at, p.updated_at) asc
  limit greatest(1, least(limit_rows, 100));
$$;

grant execute on function public.get_leaderboard(integer) to anon, authenticated;

-- 6. Aktifkan Supabase Realtime bagi sinkronisasi langsung & kemas kini papan pendahulu
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'student_progress'
  ) then
    alter publication supabase_realtime add table public.student_progress;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'student_profiles'
  ) then
    alter publication supabase_realtime add table public.student_profiles;
  end if;
end $$;
