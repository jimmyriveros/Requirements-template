-- =====================================================================
--  Requirements Template — Esquema de base de datos (Fase 1)
--  Pega este archivo completo en:  Supabase → SQL Editor → New query → Run
--  Es idempotente: puedes ejecutarlo varias veces sin romper nada.
-- =====================================================================

-- ---------- Extensiones ----------
create extension if not exists "pgcrypto";

-- ---------- Tabla: requirements ----------
create table if not exists public.requirements (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  title         text not null,
  description   text not null default '',
  status        text not null default 'draft'
                  check (status in ('draft', 'ready', 'in_analysis', 'documented')),
  base_answers  jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists requirements_user_id_idx
  on public.requirements (user_id, created_at desc);

-- ---------- Tabla: requirement_files ----------
create table if not exists public.requirement_files (
  id              uuid primary key default gen_random_uuid(),
  requirement_id  uuid not null references public.requirements (id) on delete cascade,
  user_id         uuid not null references auth.users (id) on delete cascade,
  name            text not null,
  storage_path    text not null,
  mime_type       text,
  size            bigint not null default 0,
  kind            text not null default 'other'
                    check (kind in ('mockup', 'zip', 'pdf', 'doc', 'other')),
  relative_path   text,
  created_at      timestamptz not null default now()
);

create index if not exists requirement_files_req_idx
  on public.requirement_files (requirement_id);

-- ---------- Trigger: mantener updated_at ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_requirements_updated_at on public.requirements;
create trigger trg_requirements_updated_at
  before update on public.requirements
  for each row execute function public.set_updated_at();

-- ---------- Row Level Security ----------
alter table public.requirements enable row level security;
alter table public.requirement_files enable row level security;

-- requirements: cada usuario ve/gestiona solo lo suyo
drop policy if exists "req_select_own" on public.requirements;
create policy "req_select_own" on public.requirements
  for select using (auth.uid() = user_id);

drop policy if exists "req_insert_own" on public.requirements;
create policy "req_insert_own" on public.requirements
  for insert with check (auth.uid() = user_id);

drop policy if exists "req_update_own" on public.requirements;
create policy "req_update_own" on public.requirements
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "req_delete_own" on public.requirements;
create policy "req_delete_own" on public.requirements
  for delete using (auth.uid() = user_id);

-- requirement_files: idem
drop policy if exists "file_select_own" on public.requirement_files;
create policy "file_select_own" on public.requirement_files
  for select using (auth.uid() = user_id);

drop policy if exists "file_insert_own" on public.requirement_files;
create policy "file_insert_own" on public.requirement_files
  for insert with check (auth.uid() = user_id);

drop policy if exists "file_delete_own" on public.requirement_files;
create policy "file_delete_own" on public.requirement_files
  for delete using (auth.uid() = user_id);

-- =====================================================================
--  Storage: bucket privado para archivos de requerimientos
--  Convención de ruta:  {user_id}/{requirement_id}/{archivo}
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('requirement-files', 'requirement-files', false)
on conflict (id) do nothing;

-- Cada usuario solo accede a los objetos dentro de su carpeta (primer segmento = su uid)
drop policy if exists "files_select_own" on storage.objects;
create policy "files_select_own" on storage.objects
  for select using (
    bucket_id = 'requirement-files'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "files_insert_own" on storage.objects;
create policy "files_insert_own" on storage.objects
  for insert with check (
    bucket_id = 'requirement-files'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "files_delete_own" on storage.objects;
create policy "files_delete_own" on storage.objects
  for delete using (
    bucket_id = 'requirement-files'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
