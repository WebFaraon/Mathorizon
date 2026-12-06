-- Profilul public al unui profesor sau elev, pentru pagina utilizator.html (se ajunge acolo din clasament).
--
-- Poza, coperta, descrierea si tara stau in metadata contului (auth.users), pe care un alt utilizator nu o poate citi,
-- de aceea le citeste o functie security definer. Raspunde NUMAI pentru:
--   * un profesor activ, sau
--   * un elev care e intr-o clasa (adica cei care apar pe clasament).
-- Pentru oricine altcineva (manager, admin, elev fara clasa, cont inexistent) raspunde null, ca sa nu poata fi
-- cautat orice cont dupa id.
-- NU da niciodata e-mail, telefon sau numele real al unui elev (elevul se vede doar cu @nickname).
-- Doar pentru conturi conectate. Nu sterge si nu schimba nimic.

create or replace function public.public_profile(p_user uuid)
returns jsonb
security definer set search_path = public
language plpgsql as $$
declare
  v_today date := (now() at time zone 'Europe/Chisinau')::date;
  v_up    public.user_profiles%rowtype;
  v_meta  jsonb;
  v_created timestamptz;
  v_xp    integer := 0;
  v_streak integer := 0;
  v_rank  integer;
  v_avg   numeric;
  v_cnt   integer := 0;
  v_ach   jsonb;
  v_teacher boolean;
begin
  if auth.uid() is null or p_user is null then return null; end if;

  select * into v_up from public.user_profiles where user_id = p_user;
  if not found then return null; end if;

  v_teacher := v_up.role = 'profesor' and v_up.status = 'active';
  if not v_teacher then
    if v_up.role <> 'elev' then return null; end if;
    if not exists (select 1 from public.class_members cm where cm.student_id = p_user) then return null; end if;
  end if;

  select coalesce(u.raw_user_meta_data, '{}'::jsonb), u.created_at
    into v_meta, v_created
    from auth.users u where u.id = p_user;
  if v_meta is null then return null; end if;

  select coalesce(ts.total_xp, 0) into v_xp from public.training_stats ts where ts.user_id = p_user;
  v_xp := coalesce(v_xp, 0);

  select case when us.last_date::date >= v_today - 1 then coalesce(us.count, 0) else 0 end
    into v_streak from public.user_streak us where us.user_id = p_user;
  v_streak := coalesce(v_streak, 0);

  if not v_teacher then
    select l.rank into v_rank from public.get_xp_leaderboard(1000) l where l.user_id = p_user;
  else
    select l.rank into v_rank from public.get_teacher_leaderboard(1000) l where l.user_id = p_user;
    select avg(r.rating)::numeric, count(*)::integer into v_avg, v_cnt
      from public.teacher_reviews r where r.teacher_id = p_user;
  end if;

  select coalesce(jsonb_object_agg(b.stat, b.best), '{}'::jsonb) into v_ach
    from public.user_achievement_best b where b.user_id = p_user;

  return jsonb_build_object(
    'user_id',   p_user,
    'role',      v_up.role,
    'nickname',  v_up.nickname,
    -- numele real doar pentru profesori (elevii il stiu), niciodata pentru elevi
    'name',      case when v_teacher then coalesce(v_up.real_name, v_up.display_name, 'Profesor') else null end,
    'avatar_url', coalesce(nullif(v_meta ->> 'custom_avatar_url', ''), nullif(v_meta ->> 'avatar_url', ''), v_up.avatar_url),
    'cover_url', nullif(v_meta ->> 'custom_cover_url', ''),
    'bio',       coalesce(v_meta ->> 'bio', ''),
    'country',   coalesce(v_meta ->> 'country', ''),
    'social_url', case when v_teacher then coalesce(v_meta ->> 'social_url', '') else '' end,
    'member_since', v_created,
    'total_xp',  v_xp,
    'streak',    v_streak,
    'rank',      v_rank,
    'rating_avg', v_avg,
    'rating_count', v_cnt,
    'ach',       v_ach
  );
end;
$$;

revoke execute on function public.public_profile(uuid) from public, anon;
grant execute on function public.public_profile(uuid) to authenticated;

-- ------------------------------------------------------------
-- Verificare dupa rulare: trebuie sa returneze ZERO randuri
--
-- select p.proname
-- from pg_proc p join pg_namespace n on n.oid = p.pronamespace
-- where n.nspname = 'public' and p.proname = 'public_profile'
--   and has_function_privilege('anon', p.oid, 'execute');
-- ------------------------------------------------------------
