-- Deepgate cloud saves.
-- Paste this whole file into Supabase: SQL Editor > New query > Run. Running it twice is safe.
--
-- How it works: each player gets a secret sync code (for example DG-7K3M-Q9TX-4FPA-2WRN).
-- The database only stores a SHA-256 hash of that code, next to the save data.
-- Nobody can list or browse saves: the table itself is locked, and the game can only
-- call the two functions below, which need the full sync code.

create extension if not exists pgcrypto;

create table if not exists public.deepgate_saves (
  code_hash  text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- Lock the table: no direct reads or writes from the game, only through the functions.
alter table public.deepgate_saves enable row level security;
revoke all on public.deepgate_saves from anon, authenticated;

-- Store (or replace) the saves for a sync code. Returns the time it was stored.
create or replace function public.deepgate_save_put(sync_code text, save_data jsonb)
returns timestamptz
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  stamp timestamptz := now();
begin
  if sync_code is null or length(sync_code) < 16 or length(sync_code) > 64 then
    raise exception 'bad sync code';
  end if;
  if pg_column_size(save_data) > 262144 then
    raise exception 'save too large';
  end if;
  insert into public.deepgate_saves (code_hash, data, updated_at)
  values (encode(digest(upper(sync_code), 'sha256'), 'hex'), save_data, stamp)
  on conflict (code_hash) do update set data = excluded.data, updated_at = excluded.updated_at;
  return stamp;
end;
$$;

-- Fetch the saves for a sync code (null if there are none yet).
create or replace function public.deepgate_save_get(sync_code text)
returns table (data jsonb, updated_at timestamptz)
language sql
security definer
set search_path = public, extensions
as $$
  select s.data, s.updated_at from public.deepgate_saves s
  where s.code_hash = encode(digest(upper(sync_code), 'sha256'), 'hex');
$$;

revoke all on function public.deepgate_save_put(text, jsonb) from public;
revoke all on function public.deepgate_save_get(text) from public;
grant execute on function public.deepgate_save_put(text, jsonb) to anon, authenticated;
grant execute on function public.deepgate_save_get(text) to anon, authenticated;
