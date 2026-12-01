-- Testul de nivel: linkul cere numele și clasa, iar elevul nu le poate schimba.
--
-- Înainte numele, clasa și telefonul erau opționale la crearea unui link, deci un rezultat putea ajunge la manager fără să se știe cine l-a dat.
-- Acum:
--   level_test_create_link  cere numele (cel puțin 2 litere) și clasa (5 la 12); telefonul rămâne opțional;
--   level_test_submit       pentru un rezultat cu link ia clasa din link (la fel ca numele și telefonul), nu din ce trimite browserul;
--   level_test_link_info    spune și dacă linkul are telefonul părintelui (has_phone), ca pagina să nu mai ceară contactul.
-- Funcțiile au aceleași semnături ca înainte: drepturile rămân (create_link și mark pentru authenticated, link_info și submit și pentru anon).
-- Linkurile făcute înainte, fără nume sau clasă, merg ca până acum (clasa o alege elevul).

create or replace function public.level_test_create_link(p_name text, p_class int, p_phone text)
returns text
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  v_alpha constant text := 'abcdefghjkmnpqrstuvwxyz23456789';
  v_code text;
  v_try int := 0;
  v_name text := nullif(btrim(left(btrim(regexp_replace(regexp_replace(coalesce(p_name, ''), '[^[:alpha:] ''-]', '', 'g'), '\s+', ' ', 'g')), 40)), '');
  v_phone text := nullif(btrim(coalesce(p_phone, '')), '');
begin
  if not public.reg_is_staff() then raise exception 'not allowed'; end if;
  if v_name is null or length(regexp_replace(v_name, '[^[:alpha:]]', '', 'g')) < 2 then raise exception 'bad-name'; end if;
  if p_class is null or p_class < 5 or p_class > 12 then raise exception 'bad-class'; end if;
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

create or replace function public.level_test_link_info(p_code text)
returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare l public.level_test_links; v_used int;
begin
  select * into l from public.level_test_links where code = lower(btrim(coalesce(p_code, '')));
  if not found then return jsonb_build_object('ok', false); end if;
  select count(*) into v_used from public.level_tests where link_code = l.code;
  return jsonb_build_object('ok', true, 'name', l.student_name, 'cls', l.class_no, 'has_phone', l.parent_phone is not null, 'used', v_used >= l.max_uses);
end $$;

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
  v_name := nullif(btrim(left(btrim(regexp_replace(regexp_replace(coalesce(p ->> 'name', ''), '[^[:alpha:] ''-]', '', 'g'), '\s+', ' ', 'g')), 40)), '');
  v_contact := nullif(left(btrim(coalesce(p ->> 'contact', '')), 80), '');
  v_grade := case when (p ->> 'grade') ~ '^[0-9]+$' then least(10, greatest(1, (p ->> 'grade')::int)) end;
  v_secs := least(7200, greatest(0, coalesce(nullif(p ->> 'seconds', '')::int, 0)));

  if v_code is not null then
    select * into l from public.level_test_links where code = v_code;
    if not found then raise exception 'bad-link'; end if;
    if (select count(*) from public.level_tests where link_code = l.code) >= l.max_uses then raise exception 'link-used'; end if;
    -- ce a pus managerul în link nu se schimbă din browser
    v_name := coalesce(l.student_name, v_name);
    v_cls := coalesce(l.class_no, v_cls);
    v_contact := coalesce(l.parent_phone, v_contact);
  else
    if (select count(*) from public.level_tests where source = 'public' and created_at > now() - interval '1 hour') >= 60 then raise exception 'busy'; end if;
  end if;
  if v_cls is null or v_cls < 5 or v_cls > 12 then raise exception 'bad-class'; end if;

  insert into public.level_tests (link_code, source, student_name, class_no, parent_contact, grade, points, max_points, level, level_sub, seconds, topics, recs, answers)
  values (v_code, case when v_code is null then 'public' else 'link' end, v_name, v_cls, v_contact, v_grade,
          nullif(p ->> 'points', '')::numeric, nullif(p ->> 'max', '')::numeric,
          nullif(left(coalesce(p ->> 'level', ''), 60), ''), nullif(left(coalesce(p ->> 'levelSub', ''), 120), ''),
          v_secs, v_topics, v_recs, v_ans)
  returning id into v_id;
  return v_id;
end $$;

-- verificare (anon trebuie să aibă EXECUTE doar pe level_test_link_info și level_test_submit; create_link și mark nu):
--   select routine_name, grantee from information_schema.routine_privileges
--    where routine_schema = 'public' and routine_name like 'level_test_%' and grantee in ('anon', 'public') order by 1;
