-- Testul de nivel: rezultatele ajung la manageri, în consolă (pagina "Teste de nivel").
--
-- Fluxul: managerul face din consolă un link pentru un elev (nume, clasă, telefonul părintelui; linkul are un cod scurt,
-- nu pune date personale în adresă), îl trimite părintelui; elevul face testul FĂRĂ cont; la final rezultatul se salvează
-- aici și apare în consolă la toți managerii și la admin, marcat "nou" până când cineva îl marchează "contactat".
-- Fără link (testul deschis din pagina de start) rezultatul se salvează la fel, marcat "fără link".
--
-- Cine citește: adminul și managerii aprobați (reg_is_staff()), toți la fel (decizie provizorie: de restrâns dacă se cere).
-- Cine scrie: doar funcțiile de mai jos. Elevul fără cont (anon) poate doar:
--   level_test_link_info  (află numele și clasa din link, nimic altceva)
--   level_test_submit     (trimite rezultatul; un link primește cel mult max_uses rezultate; fără link, cel mult 60 pe oră în total)
-- Nota și punctajul sunt calculate în browser (ca simulările), deci un elev le poate falsifica: contează pentru triere, nu ca probă.

create table if not exists public.level_test_links (
  code         text primary key,
  created_by   uuid default auth.uid(),
  created_at   timestamptz not null default now(),
  student_name text,
  class_no     int check (class_no between 5 and 12),
  parent_phone text check (parent_phone is null or parent_phone ~ '^\+373[67][0-9]{7}$'),
  max_uses     int not null default 3 check (max_uses between 1 and 20)
);

create table if not exists public.level_tests (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  link_code     text references public.level_test_links(code) on delete set null,
  source        text not null check (source in ('link', 'public')),
  student_name  text,
  class_no      int not null check (class_no between 5 and 12),
  parent_contact text,
  grade         int check (grade between 1 and 10),
  points        numeric,
  max_points    numeric,
  level         text,
  level_sub     text,
  seconds       int check (seconds between 0 and 7200),
  topics        jsonb not null default '[]'::jsonb,
  recs          jsonb not null default '[]'::jsonb,
  answers       jsonb not null default '[]'::jsonb,
  status        text not null default 'nou' check (status in ('nou', 'contactat')),
  contacted_by  uuid,
  contacted_at  timestamptz,
  note          text
);
create index if not exists level_tests_created_idx on public.level_tests (created_at desc);
create index if not exists level_tests_link_idx on public.level_tests (link_code);

alter table public.level_test_links enable row level security;
alter table public.level_tests enable row level security;

drop policy if exists level_test_links_staff_select on public.level_test_links;
create policy level_test_links_staff_select on public.level_test_links for select to authenticated using (public.reg_is_staff());
drop policy if exists level_tests_staff_select on public.level_tests;
create policy level_tests_staff_select on public.level_tests for select to authenticated using (public.reg_is_staff());

revoke all on public.level_test_links from anon, public, authenticated;
revoke all on public.level_tests from anon, public, authenticated;
grant select on public.level_test_links to authenticated;
grant select on public.level_tests to authenticated;

-- ---------------------------------------------------------------
-- Managerul face un link
-- ---------------------------------------------------------------
create or replace function public.level_test_create_link(p_name text, p_class int, p_phone text)
returns text
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  v_alpha constant text := 'abcdefghjkmnpqrstuvwxyz23456789';
  v_code text;
  v_try int := 0;
  v_name text := nullif(left(btrim(regexp_replace(regexp_replace(coalesce(p_name, ''), '[^[:alpha:] ''-]', '', 'g'), '\s+', ' ', 'g')), 40), '');
  v_phone text := nullif(btrim(coalesce(p_phone, '')), '');
begin
  if not public.reg_is_staff() then raise exception 'not allowed'; end if;
  if p_class is not null and (p_class < 5 or p_class > 12) then raise exception 'bad-class'; end if;
  if v_phone is not null and v_phone !~ '^\+373[67][0-9]{7}$' then raise exception 'bad-phone'; end if;
  loop
    v_code := '';
    for i in 1..8 loop v_code := v_code || substr(v_alpha, 1 + floor(random() * length(v_alpha))::int, 1); end loop;
    exit when not exists (select 1 from public.level_test_links where code = v_code);
    v_try := v_try + 1;
    if v_try > 20 then raise exception 'code-collision'; end if;
  end loop;
  insert into public.level_test_links (code, created_by, student_name, class_no, parent_phone)
  values (v_code, auth.uid(), v_name, p_class, v_phone);
  return v_code;
end $$;

-- ---------------------------------------------------------------
-- Elevul deschide linkul: află numele și clasa (nimic altceva, nici telefonul)
-- ---------------------------------------------------------------
create or replace function public.level_test_link_info(p_code text)
returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare l public.level_test_links; v_used int;
begin
  select * into l from public.level_test_links where code = lower(btrim(coalesce(p_code, '')));
  if not found then return jsonb_build_object('ok', false); end if;
  select count(*) into v_used from public.level_tests where link_code = l.code;
  return jsonb_build_object('ok', true, 'name', l.student_name, 'cls', l.class_no, 'used', v_used >= l.max_uses);
end $$;

-- ---------------------------------------------------------------
-- Elevul termină testul: rezultatul se salvează
-- ---------------------------------------------------------------
create or replace function public.level_test_submit(p_code text, p jsonb)
returns uuid
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  l public.level_test_links;
  v_code text := nullif(lower(btrim(coalesce(p_code, ''))), '');
  v_cls int; v_name text; v_contact text; v_grade int; v_secs int; v_id uuid;
  v_topics jsonb := coalesce(p -> 'topics', '[]'::jsonb);
  v_recs jsonb := coalesce(p -> 'recs', '[]'::jsonb);
  v_ans jsonb := coalesce(p -> 'answers', '[]'::jsonb);
begin
  if p is null or jsonb_typeof(p) <> 'object' then raise exception 'bad-input'; end if;
  if jsonb_typeof(v_topics) <> 'array' or jsonb_typeof(v_recs) <> 'array' or jsonb_typeof(v_ans) <> 'array' then raise exception 'bad-input'; end if;
  if length(v_topics::text) > 6000 or length(v_recs::text) > 8000 or length(v_ans::text) > 20000 then raise exception 'too-big'; end if;

  v_cls := nullif(p ->> 'cls', '')::int;
  if v_cls is null or v_cls < 5 or v_cls > 12 then raise exception 'bad-class'; end if;
  v_name := nullif(left(btrim(regexp_replace(regexp_replace(coalesce(p ->> 'name', ''), '[^[:alpha:] ''-]', '', 'g'), '\s+', ' ', 'g')), 40), '');
  v_contact := nullif(left(btrim(coalesce(p ->> 'contact', '')), 80), '');
  v_grade := case when (p ->> 'grade') ~ '^[0-9]+$' then least(10, greatest(1, (p ->> 'grade')::int)) end;
  v_secs := least(7200, greatest(0, coalesce(nullif(p ->> 'seconds', '')::int, 0)));

  if v_code is not null then
    select * into l from public.level_test_links where code = v_code;
    if not found then raise exception 'bad-link'; end if;
    if (select count(*) from public.level_tests where link_code = l.code) >= l.max_uses then raise exception 'link-used'; end if;
    v_name := coalesce(l.student_name, v_name);
    v_contact := coalesce(l.parent_phone, v_contact);
  else
    if (select count(*) from public.level_tests where source = 'public' and created_at > now() - interval '1 hour') >= 60 then raise exception 'busy'; end if;
  end if;

  insert into public.level_tests (link_code, source, student_name, class_no, parent_contact, grade, points, max_points, level, level_sub, seconds, topics, recs, answers)
  values (v_code, case when v_code is null then 'public' else 'link' end, v_name, v_cls, v_contact, v_grade,
          nullif(p ->> 'points', '')::numeric, nullif(p ->> 'max', '')::numeric,
          nullif(left(coalesce(p ->> 'level', ''), 60), ''), nullif(left(coalesce(p ->> 'levelSub', ''), 120), ''),
          v_secs, v_topics, v_recs, v_ans)
  returning id into v_id;
  return v_id;
end $$;

-- ---------------------------------------------------------------
-- Managerul marchează "contactat" (sau redeschide), cu o notă
-- ---------------------------------------------------------------
create or replace function public.level_test_mark(p_id uuid, p_what text, p_note text default null)
returns void
language plpgsql security definer set search_path = public, pg_temp
as $$
begin
  if not public.reg_is_staff() then raise exception 'not allowed'; end if;
  if p_what = 'contacted' then
    update public.level_tests set status = 'contactat', contacted_by = auth.uid(), contacted_at = now(), note = coalesce(nullif(left(btrim(coalesce(p_note, '')), 400), ''), note) where id = p_id;
  elsif p_what = 'reopen' then
    update public.level_tests set status = 'nou', contacted_by = null, contacted_at = null where id = p_id;
  elsif p_what = 'note' then
    update public.level_tests set note = nullif(left(btrim(coalesce(p_note, '')), 400), '') where id = p_id;
  else
    raise exception 'bad-action';
  end if;
end $$;

-- drepturi: funcțiile noi nu le are nimeni din oficiu
revoke all on function public.level_test_create_link(text, int, text) from public, anon, authenticated;
revoke all on function public.level_test_link_info(text) from public, anon, authenticated;
revoke all on function public.level_test_submit(text, jsonb) from public, anon, authenticated;
revoke all on function public.level_test_mark(uuid, text, text) from public, anon, authenticated;
grant execute on function public.level_test_create_link(text, int, text) to authenticated;
grant execute on function public.level_test_mark(uuid, text, text) to authenticated;
grant execute on function public.level_test_link_info(text) to anon, authenticated;     -- intenționat: elevul nu are cont
grant execute on function public.level_test_submit(text, jsonb) to anon, authenticated; -- intenționat: elevul nu are cont

-- verificare 1 (trebuie să dea zero rânduri): nimic pe tabele pentru anon
--   select grantee, table_name, privilege_type from information_schema.role_table_grants
--    where table_schema = 'public' and table_name in ('level_tests', 'level_test_links') and grantee in ('anon', 'public');
-- verificare 2 (anon trebuie să aibă EXECUTE doar pe level_test_link_info și level_test_submit):
--   select routine_name, grantee from information_schema.routine_privileges
--    where routine_schema = 'public' and routine_name like 'level_test_%' and grantee in ('anon', 'public') order by 1;
