-- Beatmark online backup. Run this once in Supabase > SQL Editor, after setup.sql. Safe to run again: it keeps existing data.
-- Each person can reach only their own backup, only through the functions below, and turning it off deletes it.
begin;
create table if not exists beatmark.backups(
  who uuid primary key references beatmark.profiles(id) on delete cascade,
  gen uuid not null default gen_random_uuid(), at timestamptz not null default now(), changed timestamptz);
create sequence if not exists beatmark.backup_seq;
create table if not exists beatmark.backup_docs(
  who uuid not null references beatmark.backups(who) on delete cascade,
  id text not null check (id ~ '^(settings|s-[a-z0-9]{1,40})$'),
  doc jsonb not null, u bigint not null, seq bigint not null default nextval('beatmark.backup_seq'), primary key (who, id));
create index if not exists backup_docs_seq on beatmark.backup_docs(who, seq);
alter table beatmark.backups enable row level security;
alter table beatmark.backup_docs enable row level security;
revoke all on beatmark.backups, beatmark.backup_docs from public, anon, authenticated;
revoke all on sequence beatmark.backup_seq from public, anon, authenticated;

-- the caller's own backup, locked so two of their devices take turns
create or replace function beatmark.my_backup(g uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(); begin
  perform 1 from beatmark.backups b where b.who = u and b.gen = g for update;
  if not found then raise exception 'backup_off'; end if; return u; end $$;
revoke execute on function beatmark.my_backup(uuid) from public, anon, authenticated;

create or replace function public.bm_backup_state() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare w uuid := beatmark.me(); begin
  return coalesce((select jsonb_build_object('gen', b.gen, 'changed', b.changed, 'count',
    (select count(*) from beatmark.backup_docs d where d.who = w and d.id <> 'settings' and not (d.doc ? 'del'))) from beatmark.backups b where b.who = w), '{}'); end $$;

create or replace function public.bm_backup_on() returns uuid
language plpgsql security definer set search_path = '' as $$
declare w uuid := beatmark.me(); k uuid; begin
  insert into beatmark.backups(who) values (w) on conflict do nothing;
  select gen into k from beatmark.backups where who = w; return k; end $$;

create or replace function public.bm_backup_off() returns void
language plpgsql security definer set search_path = '' as $$
begin delete from beatmark.backups where who = beatmark.me(); end $$;

-- docs: [{id, doc}]. The newest change to a workout wins. Returns ids that were too big or malformed
create or replace function public.bm_backup_push(gen uuid, docs jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare w uuid := beatmark.my_backup($1); x jsonb; bad jsonb := '[]'; begin
  if jsonb_typeof(docs) is distinct from 'array' or jsonb_array_length(docs) > 100 then raise exception 'That backup could not be read.'; end if;
  for x in select * from jsonb_array_elements(docs) loop
    if coalesce(x->>'id', '') !~ '^(settings|s-[a-z0-9]{1,40})$' or jsonb_typeof(x->'doc') is distinct from 'object'
      or coalesce(x->'doc'->>'u', '') !~ '^[0-9]{1,15}$' or octet_length((x->'doc')::text) > 100000 then
      bad := bad || jsonb_build_array(x->'id'); continue; end if;
    insert into beatmark.backup_docs as d (who, id, doc, u) values (w, x->>'id', x->'doc', (x->'doc'->>'u')::bigint)
      on conflict (who, id) do update set doc = excluded.doc, u = excluded.u, seq = nextval('beatmark.backup_seq') where excluded.u > d.u;
  end loop;
  if (select count(*) from beatmark.backup_docs d where d.who = w) > 10000 then raise exception 'Your online backup is full.'; end if;
  update beatmark.backups b set changed = now() where b.who = w;
  return bad; end $$;

create or replace function public.bm_backup_pull(gen uuid, after bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare w uuid := beatmark.my_backup($1); begin
  return (select jsonb_build_object('docs', coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'doc', q.doc) order by q.seq), '[]'), 'cursor', coalesce(max(q.seq), $2), 'more', count(*) = 200)
    from (select d.* from beatmark.backup_docs d where d.who = w and d.seq > $2 order by d.seq limit 200) q); end $$;

do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'bm\_backup\_%' loop
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop; end $$;
commit;
notify pgrst, 'reload schema';
select 'Online backup is ready' as result;
