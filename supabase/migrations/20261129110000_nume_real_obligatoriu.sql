-- ============================================================
-- Numele real, obligatoriu pentru toti ("Nume Prenume"), schimbat doar de administrator
--
-- Pana acum numele unui cont era ce scria persoana in formular sau ce avea in contul Google
-- (user_metadata), iar la fiecare conectare se copia in user_profiles.display_name. Un cont Google
-- putea ajunge cu un nume inventat, iar elevul si-l putea schimba oricand din profil.
--
-- Acum:
--   * user_profiles.real_name = numele real, in ordinea "Nume Prenume" (ex. "Bivol Dragos")
--   * il pune persoana O SINGURA DATA, din wizardul de la prima conectare (set_real_name); dupa aceea
--     il schimba doar administratorul (admin_set_real_name, sau prin numele oficial la profesori si manageri)
--   * display_name urmeaza real_name: sync_own_profile_identity nu-l mai rescrie din contul Google
--   * cererea de alaturare la o clasa foloseste numele real din baza, nu ce trimite browserul
--   * my_student_profile intoarce si real_name (null = inca nu l-a spus, wizardul i-l cere)
--
-- Conturile existente au real_name nul: la urmatoarea conectare (elev, profesor, manager) primesc pasul
-- cu numele. Administratorul nu are wizard (ii pune numele din Conturi sau din Elevi, daca vrea).
-- ============================================================

alter table public.user_profiles add column if not exists real_name text;
alter table public.user_profiles add column if not exists real_name_set_at timestamptz;

-- Numele valid: 2 pana la 5 cuvinte, fiecare doar litere (cu diacritice), cratima sau apostrof in interior,
-- minim doua litere pe cuvant, cel mult 60 de caractere. Intoarce numele curatat (spatii simple, litere mari la inceput
-- daca a fost scris tot cu litere mici sau tot cu litere mari) sau null daca nu e valid.
create or replace function public._clean_real_name(p text) returns text
language plpgsql immutable set search_path = public as $$
declare
  n text := regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g');
  w text;
  cnt int;
begin
  if n = '' or length(n) > 60 then return null; end if;
  cnt := 0;
  foreach w in array string_to_array(n, ' ') loop
    cnt := cnt + 1;
    if w !~ '^[A-Za-zÀ-ÖØ-öø-ÿĂăÂâÎîȘșȚțŞşŢţ][A-Za-zÀ-ÖØ-öø-ÿĂăÂâÎîȘșȚțŞşŢţ''’-]*[A-Za-zÀ-ÖØ-öø-ÿĂăÂâÎîȘșȚțŞşŢţ]$' then return null; end if;
  end loop;
  if cnt < 2 or cnt > 5 then return null; end if;
  if n = lower(n) or n = upper(n) then n := initcap(n); end if;
  return n;
end $$;
revoke all on function public._clean_real_name(text) from public, anon, authenticated;

-- Un utilizator nu poate crea singur un profil cu real_name deja pus: doar functiile de mai jos il scriu
-- (administratorul, serviciul si migrarile au auth.uid() nul sau trec prin functii security definer)
create or replace function public._user_profiles_real_name_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null then
    new.real_name := null;
    new.real_name_set_at := null;
  end if;
  return new;
end $$;
revoke all on function public._user_profiles_real_name_guard() from public, anon, authenticated;
drop trigger if exists user_profiles_real_name_guard on public.user_profiles;
create trigger user_profiles_real_name_guard before insert on public.user_profiles
  for each row execute function public._user_profiles_real_name_guard();

-- Persoana isi spune numele o singura data. A doua oara raspunde 'locked' cu numele deja salvat.
create or replace function public.set_real_name(p_name text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r text;
  cur text;
  v text := public._clean_real_name(p_name);
begin
  if uid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  select role, real_name into r, cur from public.user_profiles where user_id = uid;
  if r is null then return jsonb_build_object('ok', false, 'error', 'no_profile'); end if;
  if cur is not null then return jsonb_build_object('ok', false, 'error', 'locked', 'name', cur); end if;
  if v is null then return jsonb_build_object('ok', false, 'error', 'invalid'); end if;
  update public.user_profiles
     set real_name = v, real_name_set_at = now(), display_name = v
   where user_id = uid;
  return jsonb_build_object('ok', true, 'name', v);
end $$;
revoke execute on function public.set_real_name(text) from public, anon;
grant execute on function public.set_real_name(text) to authenticated;

-- Administratorul schimba numele real al oricarui cont (elev, profesor, manager)
create or replace function public.admin_set_real_name(p_user uuid, p_name text) returns void
language plpgsql security definer set search_path = public as $$
declare v text := public._clean_real_name(p_name);
begin
  if not public.reg_is_admin() then raise exception 'not authorized'; end if;
  if v is null then raise exception 'invalid name'; end if;
  update public.user_profiles set real_name = v, real_name_set_at = now(), display_name = v where user_id = p_user;
  if not found then raise exception 'no such account'; end if;
end $$;
revoke execute on function public.admin_set_real_name(uuid, text) from public, anon;
grant execute on function public.admin_set_real_name(uuid, text) to authenticated;

-- display_name nu se mai rescrie din contul Google cand exista un nume real
create or replace function public.sync_own_profile_identity(p_display_name text, p_avatar_url text)
returns void
security definer set search_path = public
language plpgsql as $$
begin
  if auth.uid() is null then
    return;
  end if;

  update public.user_profiles
     set display_name = coalesce(real_name, p_display_name),
         avatar_url   = p_avatar_url
   where user_id = auth.uid();
end;
$$;

-- Profilul propriu intoarce si numele real (cheia exista mereu; valoarea e null cat timp nu l-a spus)
create or replace function public.my_student_profile()
returns jsonb
security definer set search_path = public
language sql stable as $$
  select jsonb_build_object(
    'role', up.role,
    'nickname', up.nickname,
    'grade', up.grade,
    'onboarded', up.onboarded_at is not null,
    'real_name', up.real_name,
    'locked_until', case
      when up.nickname is not null and coalesce(up.nickname_changed_at, up.onboarded_at) is not null
           and now() < coalesce(up.nickname_changed_at, up.onboarded_at) + interval '60 days'
      then coalesce(up.nickname_changed_at, up.onboarded_at) + interval '60 days'
      else null end
  )
  from public.user_profiles up
  where up.user_id = auth.uid();
$$;

-- Cererea de alaturare: numele vine din baza (numele real), nu din ce trimite browserul
create or replace function public.request_join_class(p_code text, p_name text default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  c public.classes;
  r public.class_join_requests;
  v_name text;
begin
  if v_uid is null then return jsonb_build_object('status', 'auth'); end if;

  if (select count(*) from public.class_join_attempts where user_id = v_uid and at > now() - interval '15 minutes') >= 10 then
    return jsonb_build_object('status', 'too_many');
  end if;

  select * into c from public.classes where invite_code = upper(btrim(coalesce(p_code, '')));
  if not found then
    insert into public.class_join_attempts (user_id) values (v_uid);
    delete from public.class_join_attempts where at < now() - interval '1 day';
    return jsonb_build_object('status', 'not_found');
  end if;
  if c.teacher_id = v_uid then return jsonb_build_object('status', 'own_class'); end if;
  if exists (select 1 from public.class_members where class_id = c.id and student_id = v_uid) then
    return jsonb_build_object('status', 'already_member', 'class_name', c.name);
  end if;

  v_name := coalesce(
    (select nullif(btrim(real_name), '') from public.user_profiles where user_id = v_uid),
    nullif(btrim(p_name), ''),
    (select nullif(btrim(display_name), '') from public.user_profiles where user_id = v_uid),
    'Elev');

  select * into r from public.class_join_requests where class_id = c.id and student_id = v_uid;
  if found then
    if r.status = 'pending' then return jsonb_build_object('status', 'already_pending', 'class_name', c.name); end if;
    if r.status = 'rejected' and r.decided_at > now() - interval '24 hours' then
      return jsonb_build_object('status', 'rejected_wait', 'class_name', c.name, 'retry_at', r.decided_at + interval '24 hours');
    end if;
    update public.class_join_requests
      set status = 'pending', student_name = v_name, class_name = c.name, created_at = now(), decided_at = null, decided_by = null
      where id = r.id;
  else
    insert into public.class_join_requests (class_id, student_id, student_name, class_name) values (c.id, v_uid, v_name, c.name);
  end if;
  return jsonb_build_object('status', 'pending', 'class_name', c.name);
end $$;

-- Aprobarea unui profesor sau manager si schimbarea numelui oficial pun si numele real si numele afisat
create or replace function public.admin_set_account_status(p_user uuid, p_status text, p_name text default null)
returns void
language plpgsql security definer set search_path = public as $$
declare v_name text := nullif(regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g'), ''); v_role text;
begin
  if not public.reg_is_admin() then raise exception 'not authorized'; end if;
  if p_status not in ('active', 'rejected') then raise exception 'invalid status'; end if;
  select role into v_role from public.user_profiles where user_id = p_user and role in ('profesor', 'manager');
  if v_role is null then raise exception 'not a teacher or manager'; end if;
  if p_status = 'active' then
    if v_name is null then raise exception 'name required'; end if;
    if exists (select 1 from public.user_profiles where user_id <> p_user and official_name is not null and public.name_key(official_name) = public.name_key(v_name)) then raise exception 'name taken'; end if;
    update public.user_profiles
       set status = 'active', official_name = v_name, config_synced_at = null,
           real_name = coalesce(public._clean_real_name(v_name), real_name),
           real_name_set_at = case when public._clean_real_name(v_name) is not null then now() else real_name_set_at end,
           display_name = coalesce(public._clean_real_name(v_name), display_name)
     where user_id = p_user;
    if v_role = 'profesor' then update public.reg_workbooks set teacher_name = v_name where owner_user_id = p_user; end if;
  else
    update public.user_profiles set status = 'rejected' where user_id = p_user;
  end if;
end $$;

create or replace function public.admin_set_official_name(p_user uuid, p_name text)
returns void
language plpgsql security definer set search_path = public as $$
declare v_name text := nullif(regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g'), ''); r record;
begin
  if not public.reg_is_admin() then raise exception 'not authorized'; end if;
  if v_name is null then raise exception 'name required'; end if;
  select role, official_name into r from public.user_profiles where user_id = p_user and role in ('profesor', 'manager');
  if not found then raise exception 'not a teacher or manager'; end if;
  if exists (select 1 from public.user_profiles where user_id <> p_user and official_name is not null and public.name_key(official_name) = public.name_key(v_name)) then raise exception 'name taken'; end if;
  if r.role = 'manager' and r.official_name is not null and r.official_name <> v_name
     and exists (select 1 from public.reg_students s where public.name_key(s.manager) = public.name_key(r.official_name)) then
    raise exception 'manager has students';
  end if;
  update public.user_profiles
     set official_name = v_name, config_synced_at = case when r.role = 'manager' then null else config_synced_at end,
         real_name = coalesce(public._clean_real_name(v_name), real_name),
         real_name_set_at = case when public._clean_real_name(v_name) is not null then now() else real_name_set_at end,
         display_name = coalesce(public._clean_real_name(v_name), display_name)
   where user_id = p_user;
  if r.role = 'profesor' then update public.reg_workbooks set teacher_name = v_name where owner_user_id = p_user; end if;
end $$;

-- Listele din Conturi arata numele real daca exista (si propun acel nume la aprobare)
create or replace function public.admin_professor_overview()
returns table (user_id uuid, email text, full_name text, status text, created_at timestamptz, avatar_url text, workbook_ids uuid[], classes_count bigint, official_name text)
language plpgsql security definer set search_path = public as $$
begin
  if not public.reg_is_admin() then raise exception 'not authorized'; end if;
  return query
    select up.user_id, au.email::text, coalesce(up.real_name, au.raw_user_meta_data->>'full_name')::text, up.status, up.created_at, up.avatar_url,
           coalesce((select array_agg(w.id order by w.created_at) from public.reg_workbooks w where w.owner_user_id = up.user_id), '{}'::uuid[]),
           (select count(*) from public.classes c where c.teacher_id = up.user_id), up.official_name
    from public.user_profiles up
    join auth.users au on au.id = up.user_id
    where up.role = 'profesor'
    order by up.created_at desc;
end $$;

create or replace function public.admin_manager_overview()
returns table (user_id uuid, email text, full_name text, status text, created_at timestamptz, avatar_url text, official_name text, config_synced_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.reg_is_admin() then raise exception 'not authorized'; end if;
  return query
    select up.user_id, au.email::text, coalesce(up.real_name, au.raw_user_meta_data->>'full_name')::text, up.status, up.created_at, up.avatar_url, up.official_name, up.config_synced_at
    from public.user_profiles up join auth.users au on au.id = up.user_id
    where up.role = 'manager'
    order by up.created_at desc;
end $$;

-- Lista conturilor elevilor legati de registre (fisa din Elevi) arata numele real
create or replace function public.admin_student_accounts()
returns table (reg_group_id uuid, reg_student_name text, user_id uuid, email text, full_name text, plan text)
language plpgsql security definer set search_path = public as $$
begin
  if not public.reg_is_staff() then raise exception 'not authorized'; end if;
  return query
    select c.reg_group_id, l.reg_student_name, l.student_id, au.email::text, coalesce(up.real_name, au.raw_user_meta_data->>'full_name')::text, up.plan
    from public.class_member_links l
    join public.classes c on c.id = l.class_id and c.reg_group_id is not null
    join auth.users au on au.id = l.student_id
    left join public.user_profiles up on up.user_id = l.student_id;
end $$;

-- Drepturile ramase cum erau: nimic pentru anon (create or replace le pastreaza, dar le refacem ca sa fie sigur)
do $$
declare f text;
begin
  foreach f in array array[
    'public.sync_own_profile_identity(text, text)', 'public.my_student_profile()', 'public.request_join_class(text, text)',
    'public.admin_set_account_status(uuid, text, text)', 'public.admin_set_official_name(uuid, text)',
    'public.admin_professor_overview()', 'public.admin_manager_overview()', 'public.admin_student_accounts()'
  ] loop
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;

-- ------------------------------------------------------------
-- Verificare dupa rulare: trebuie sa returneze ZERO randuri
--
-- select p.proname
-- from pg_proc p join pg_namespace n on n.oid = p.pronamespace
-- where n.nspname = 'public'
--   and p.proname in ('set_real_name', 'admin_set_real_name', '_clean_real_name', '_user_profiles_real_name_guard',
--                     'sync_own_profile_identity', 'my_student_profile', 'request_join_class',
--                     'admin_set_account_status', 'admin_set_official_name', 'admin_professor_overview', 'admin_manager_overview', 'admin_student_accounts')
--   and has_function_privilege('anon', p.oid, 'execute');
-- ------------------------------------------------------------
