-- Beatmark accounts and friends feed. Paste all of this into Supabase > SQL Editor and choose Run.
-- Safe to run again: it keeps existing data. The last result shows your owner invite code.
--
-- How it is locked down: the tables live in a schema the web API does not serve and nobody is granted
-- access to them. The app can only call the bm_ functions below, and each checks who is asking.
begin;
create schema if not exists beatmark;
revoke all on schema beatmark from public, anon, authenticated;

create table if not exists beatmark.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  owner boolean not null default false,
  joined timestamptz not null default now());
create table if not exists beatmark.invites(
  code text primary key, uses int not null default 5, owner boolean not null default false,
  expires timestamptz not null default now() + interval '14 days');
create table if not exists beatmark.friends( -- one row per pair, a < b
  a uuid not null references beatmark.profiles(id) on delete cascade,
  b uuid not null references beatmark.profiles(id) on delete cascade,
  asked_by uuid not null, ok boolean not null default false, at timestamptz not null default now(),
  primary key (a, b), check (a < b), check (asked_by in (a, b)));
create index if not exists friends_b on beatmark.friends(b);
create table if not exists beatmark.blocks(
  who uuid not null references beatmark.profiles(id) on delete cascade,
  target uuid not null references beatmark.profiles(id) on delete cascade, primary key (who, target));
create table if not exists beatmark.posts(
  id uuid primary key default gen_random_uuid(),
  author uuid not null references beatmark.profiles(id) on delete cascade,
  sid text not null check (sid ~ '^s-[a-z0-9]{1,40}$'),
  body jsonb not null check (octet_length(body::text) <= 40000),
  at timestamptz not null default clock_timestamp(), unique (author, sid));
create index if not exists posts_feed on beatmark.posts(author, at desc);
create table if not exists beatmark.reports(
  id uuid primary key default gen_random_uuid(),
  reporter uuid not null references beatmark.profiles(id) on delete cascade,
  post uuid not null references beatmark.posts(id) on delete cascade,
  reason text not null check (char_length(reason) between 1 and 300),
  at timestamptz not null default now(), done boolean not null default false, unique (reporter, post));
do $$ declare t text; begin
  foreach t in array array['profiles','invites','friends','blocks','posts','reports'] loop
    execute format('alter table beatmark.%I enable row level security', t);
    execute format('revoke all on beatmark.%I from public, anon, authenticated', t);
  end loop; end $$;

-- helpers (not callable from the app)
create or replace function beatmark.me(need_owner boolean default false) returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare p beatmark.profiles; begin
  select * into p from beatmark.profiles where id = (select auth.uid());
  if p.id is null then raise exception 'Finish joining first.'; end if;
  if need_owner and not p.owner then raise exception 'Only the owner can do that.'; end if;
  return p.id; end $$;
create or replace function beatmark.blocked(x uuid, y uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from beatmark.blocks where (who = x and target = y) or (who = y and target = x)) $$;
create or replace function beatmark.is_friend(x uuid, y uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from beatmark.friends where a = least(x, y) and b = greatest(x, y) and ok) $$;

create or replace function public.bm_join(code text, username text) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); i beatmark.invites; n text := lower(btrim($2)); begin
  if u is null then raise exception 'Sign in first.'; end if;
  if exists(select 1 from beatmark.profiles p where p.id = u) then return; end if;
  if n is null or n !~ '^[a-z0-9_]{3,20}$' then raise exception 'Usernames are 3 to 20 letters, numbers or underscores.'; end if;
  update beatmark.invites v set uses = v.uses - 1
    where v.code = lower(btrim($1)) and v.uses > 0 and v.expires > now() returning * into i;
  if i.code is null then raise exception 'That invite code is not valid or has run out.'; end if;
  begin insert into beatmark.profiles(id, username, owner) values (u, n, i.owner);
  exception when unique_violation then raise exception 'That username is taken.'; end;
end $$;

create or replace function public.bm_state() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid(); p beatmark.profiles; begin
  select * into p from beatmark.profiles where id = u;
  if p.id is null then return jsonb_build_object('me', null); end if;
  return jsonb_build_object('me', p.username, 'owner', p.owner,
    'friends', (select coalesce(jsonb_agg(jsonb_build_object('name', q.username, 'ok', f.ok, 'mine', f.asked_by = u) order by q.username), '[]')
      from beatmark.friends f join beatmark.profiles q on q.id = case when f.a = u then f.b else f.a end where u in (f.a, f.b)),
    'blocked', (select coalesce(jsonb_agg(q.username order by q.username), '[]') from beatmark.blocks k join beatmark.profiles q on q.id = k.target where k.who = u),
    'shared', (select coalesce(jsonb_agg(sid), '[]') from beatmark.posts where author = u),
    'reports', case when p.owner then (select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'reason', r.reason, 'by', x.username, 'author', y.username, 'title', o.body->>'name') order by r.at), '[]')
      from beatmark.reports r join beatmark.posts o on o.id = r.post join beatmark.profiles x on x.id = r.reporter join beatmark.profiles y on y.id = o.author where not r.done) else '[]' end);
end $$;

create or replace function public.bm_invite() returns text
language plpgsql security definer set search_path = '' as $$
declare c text := substr(replace(gen_random_uuid()::text, '-', ''), 1, 12); begin
  perform beatmark.me(true); insert into beatmark.invites(code) values (c); return c; end $$;

create or replace function public.bm_request(name text) returns text
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(); t uuid; f beatmark.friends; begin
  select id into t from beatmark.profiles where username = lower(btrim($1));
  if t = u then raise exception 'That is your own username.'; end if;
  if t is null or beatmark.blocked(u, t) then raise exception 'No one here has that username.'; end if;
  select * into f from beatmark.friends where a = least(u, t) and b = greatest(u, t);
  if f.ok then return 'friends'; end if;
  if f.a is not null then
    if f.asked_by = u then return 'asked'; end if;
    update beatmark.friends set ok = true where a = f.a and b = f.b; return 'friends'; end if;
  if (select count(*) from beatmark.friends where asked_by = u and not ok) >= 30 then raise exception 'You have too many requests waiting.'; end if;
  insert into beatmark.friends(a, b, asked_by) values (least(u, t), greatest(u, t), u) on conflict do nothing; return 'asked'; end $$;

-- only the person who was asked can accept
create or replace function public.bm_answer(name text, yes boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(); t uuid; begin
  select id into t from beatmark.profiles where username = lower($1);
  if yes then update beatmark.friends set ok = true where a = least(u, t) and b = greatest(u, t) and asked_by = t;
  else delete from beatmark.friends where a = least(u, t) and b = greatest(u, t); end if; end $$;

create or replace function public.bm_block(name text, on_ boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(); t uuid; begin
  select id into t from beatmark.profiles where username = lower($1) and id <> u;
  if t is null then return; end if;
  if on_ then
    insert into beatmark.blocks values (u, t) on conflict do nothing;
    delete from beatmark.friends where a = least(u, t) and b = greatest(u, t);
  else delete from beatmark.blocks where who = u and target = t; end if; end $$;

-- keeps only the listed fields, so notes can never be stored here
create or replace function public.bm_share(sid text, body jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(); d jsonb; begin
  if jsonb_typeof(body->'ex') is distinct from 'array' or jsonb_typeof(body->'start') is distinct from 'number' then raise exception 'That workout could not be read.'; end if;
  if (select count(*) from beatmark.posts p where p.author = u and p.at > now() - interval '1 day') >= 30
    and not exists(select 1 from beatmark.posts p where p.author = u and p.sid = $1) then raise exception 'You have shared a lot today. Try again tomorrow.'; end if;
  d := jsonb_build_object('name', left(body->>'name', 80), 'start', body->'start', 'end', body->'end', 'ex', body->'ex', 'pb', coalesce(body->'pb', '[]'));
  if octet_length(d::text) > 40000 then raise exception 'That workout is too big to share.'; end if;
  insert into beatmark.posts(author, sid, body) values (u, $1, d)
    on conflict on constraint posts_author_sid_key do update set body = excluded.body; end $$;

create or replace function public.bm_unshare(sid text) returns void
language plpgsql security definer set search_path = '' as $$
begin delete from beatmark.posts p where p.author = beatmark.me() and p.sid = $1; end $$;

-- yours and your friends', newest first, without anything you reported
create or replace function public.bm_feed(before timestamptz default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare u uuid := beatmark.me(); begin
  return (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'by', x.username, 'mine', x.author = u, 'at', x.at, 'body', x.body) order by x.at desc), '[]')
    from (select p.*, q.username from beatmark.posts p join beatmark.profiles q on q.id = p.author
      where (p.author = u or beatmark.is_friend(u, p.author)) and (before is null or p.at < before)
        and not exists(select 1 from beatmark.reports r where r.post = p.id and r.reporter = u)
      order by p.at desc limit 15) x); end $$;

create or replace function public.bm_report(post uuid, reason text) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(); begin
  if not exists(select 1 from beatmark.posts p where p.id = $1 and p.author <> u and beatmark.is_friend(u, p.author)) then raise exception 'That workout is no longer there.'; end if;
  insert into beatmark.reports(reporter, post, reason) values (u, $1, left(coalesce(nullif(btrim($2), ''), 'No reason given'), 300)) on conflict do nothing; end $$;

create or replace function public.bm_moderate(report uuid, act text) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := beatmark.me(true); p uuid; w uuid; begin
  select r.post, o.author into p, w from beatmark.reports r join beatmark.posts o on o.id = r.post where r.id = $1;
  if act = 'keep' then update beatmark.reports set done = true where id = $1;
  elsif act = 'post' then delete from beatmark.posts where id = p;
  elsif act = 'person' then
    if w = u then raise exception 'You cannot remove yourself here.'; end if;
    delete from auth.users where id = w; end if; end $$;

-- deletes the login and, through it, everything above that belongs to the person
create or replace function public.bm_leave() returns void
language plpgsql security definer set search_path = '' as $$
begin if auth.uid() is null then raise exception 'Sign in first.'; end if; delete from auth.users where id = auth.uid(); end $$;

revoke execute on all functions in schema beatmark from public, anon, authenticated;
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'bm\_%' loop
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop; end $$;

insert into beatmark.invites(code, uses, owner)
  select substr(replace(gen_random_uuid()::text, '-', ''), 1, 12), 1, true
  where not exists(select 1 from beatmark.profiles where owner) and not exists(select 1 from beatmark.invites where owner and uses > 0 and expires > now());
commit;
select coalesce((select code from beatmark.invites where owner and uses > 0 and expires > now() limit 1), 'Already set up') as your_owner_invite_code;
