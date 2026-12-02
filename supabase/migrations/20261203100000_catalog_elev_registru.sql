-- Catalogul elevului (Cabinet personal): prezentele, absentele, lectiile ramase si temele lectiilor, citite din registru.
-- Un elev nu are voie sa citeasca tabelele reg_* (sunt ale profesorului), asa ca primeste doar randul lui printr-o functie:
--   student_my_register(p_class): intoarce, pentru contul conectat, ce scrie registrul despre el in grupa clasei:
--   starea, lectiile tinute (data, tema, semnul: P prezent, A absent, M absent motivat, G prima lectie gratuita, B absent la prima lectie),
--   si cate lectii mai are platite (sold impartit la pretul pe ora; banii in lei NU se trimit elevului).
-- Elevul e recunoscut prin legatura facuta de profesor (class_member_links: contul <-> numele din registru). Fara legatura, raspunsul e
-- 'not_linked' si pagina spune ca profesorul trebuie sa-l lege. Nu schimba nimic in registru si nu scrie nimic.
-- Se ruleaza o data (utilizatorul). La sfarsit: verificarea ca anon nu poate chema functiile (trebuie sa dea zero randuri).

create or replace function public._reg_plain(t text)
returns text
language sql
immutable
set search_path = public, pg_temp
as $$
  select btrim(regexp_replace(translate(lower(coalesce(t, '')), 'ăâîșşțţ', 'aaisstt'), '\s+', ' ', 'g'));
$$;

create or replace function public.student_my_register(p_class uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  uid uuid := auth.uid();
  c record;
  g record;
  s record;
  lnk text;
  lessons jsonb;
  today date := (now() at time zone 'Europe/Chisinau')::date;
  left_n int := 0;
  owed_n int := 0;
  trial boolean;
begin
  if uid is null then return jsonb_build_object('status', 'denied'); end if;
  if not exists (select 1 from class_members m where m.class_id = p_class and m.student_id = uid) then
    return jsonb_build_object('status', 'denied');
  end if;
  select cl.id, cl.reg_group_id into c from classes cl where cl.id = p_class;
  if not found or c.reg_group_id is null then return jsonb_build_object('status', 'no_register'); end if;

  select l.reg_student_name into lnk from class_member_links l where l.class_id = p_class and l.student_id = uid;
  if lnk is null then return jsonb_build_object('status', 'not_linked'); end if;

  select rg.id, rg.price, rg.mode, rg.tab, rg.synced_at into g from reg_groups rg where rg.id = c.reg_group_id;
  if not found then return jsonb_build_object('status', 'no_register'); end if;

  select rs.col, rs.name, rs.status, rs.sold into s
    from reg_students rs
   where rs.group_id = g.id and public._reg_plain(rs.name) = public._reg_plain(lnk)
   order by rs.col
   limit 1;
  if not found then return jsonb_build_object('status', 'not_found'); end if;

  select coalesce(jsonb_agg(jsonb_build_object('iso', l.iso, 'topic', nullif(btrim(l.topic), ''), 'mark', l.marks ->> s.col) order by l.iso, l.row_no), '[]'::jsonb)
    into lessons
    from reg_lessons l
   where l.group_id = g.id and l.iso is not null and l.iso <= today and l.marks <> '{}'::jsonb;

  trial := public._reg_plain(s.status) like 'ora de proba%';
  if g.price is not null and g.price > 0 and s.sold is not null then
    if s.sold >= 0 then left_n := floor(s.sold / g.price + 1e-9)::int;
    else owed_n := ceil(-s.sold / g.price - 1e-9)::int;
    end if;
  end if;

  return jsonb_build_object(
    'status', 'ok',
    'name', s.name,
    'student_status', s.status,
    'trial', trial,
    'mode', g.mode,
    'lessons', lessons,
    'lessons_left', left_n,
    'lessons_owed', owed_n,
    'has_price', (g.price is not null and g.price > 0),
    'synced_at', g.synced_at
  );
end;
$$;

revoke all on function public._reg_plain(text) from public, anon;
revoke all on function public.student_my_register(uuid) from public, anon;
grant execute on function public._reg_plain(text) to authenticated;
grant execute on function public.student_my_register(uuid) to authenticated;

-- Verificare (trebuie sa dea ZERO randuri):
--   select routine_name, grantee from information_schema.routine_privileges
--    where routine_schema = 'public' and routine_name in ('student_my_register', '_reg_plain') and grantee = 'anon';
