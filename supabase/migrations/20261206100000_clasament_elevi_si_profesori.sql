-- Clasamente separate: elevii companiei si profesorii.
--
-- 1) Clasamentul elevilor arata doar elevii care sunt intr-o clasa (adica elevii companiei).
--    Conturile care s-au inregistrat singure si nu sunt intr-o clasa nu mai apar, dar NU se sterg:
--    cand un astfel de elev e acceptat intr-o clasa, apare singur pe clasament.
-- 2) Clasament separat pentru profesori (profesori activi). Profesorii nu primesc XP (se vor
--    gasi mai tarziu alte feluri de a-l castiga), asa ca se ordoneaza dupa seria zilnica
--    (zile la rand in care au intrat pe site), la egalitate dupa nume.
--
-- Se ruleaza dupa 20261119100000. Nu sterge nimic din baza de date.

create or replace function public.get_xp_leaderboard(p_limit integer default 500)
returns table(
  user_id      uuid,
  display_name text,
  avatar_url   text,
  total_xp     integer,
  best_streak  integer,
  rank         integer,
  nickname     text,
  streak       integer
)
security definer set search_path = public
language plpgsql as $$
declare
  v_today date := (now() at time zone 'Europe/Chisinau')::date;
begin
  return query
    select
      up.user_id,
      coalesce(up.display_name, 'Elev Teorema') as display_name,
      up.avatar_url,
      coalesce(ts.total_xp, 0) as total_xp,
      coalesce(ts.best_streak, 0) as best_streak,
      row_number() over (
        order by coalesce(ts.total_xp, 0) desc,
                 coalesce(ts.best_streak, 0) desc,
                 coalesce(up.nickname, up.display_name, 'Elev Teorema') asc
      )::integer as rank,
      up.nickname,
      case when us.last_date::date >= v_today - 1 then coalesce(us.count, 0) else 0 end::integer as streak
    from public.user_profiles up
    left join public.training_stats ts on ts.user_id = up.user_id
    left join public.user_streak us on us.user_id = up.user_id
    where up.role = 'elev'
      and exists (select 1 from public.class_members cm where cm.student_id = up.user_id)
    order by coalesce(ts.total_xp, 0) desc,
             coalesce(ts.best_streak, 0) desc,
             coalesce(up.nickname, up.display_name, 'Elev Teorema') asc
    limit greatest(p_limit, 0);
end;
$$;

create or replace function public.get_teacher_leaderboard(p_limit integer default 200)
returns table(
  user_id      uuid,
  display_name text,
  avatar_url   text,
  nickname     text,
  streak       integer,
  rank         integer
)
security definer set search_path = public
language plpgsql as $$
declare
  v_today date := (now() at time zone 'Europe/Chisinau')::date;
begin
  return query
    select
      t.user_id, t.display_name, t.avatar_url, t.nickname, t.streak,
      row_number() over (
        order by t.streak desc, coalesce(t.nickname, t.display_name) asc
      )::integer as rank
    from (
      select
        up.user_id,
        coalesce(up.real_name, up.display_name, 'Profesor Teorema') as display_name,
        up.avatar_url,
        up.nickname,
        -- seria e vie doar daca ultima zi e azi sau ieri (la fel ca la elevi)
        (case when us.last_date::date >= v_today - 1 then coalesce(us.count, 0) else 0 end)::integer as streak
      from public.user_profiles up
      left join public.user_streak us on us.user_id = up.user_id
      where up.role = 'profesor' and up.status = 'active'
    ) t
    order by t.streak desc, coalesce(t.nickname, t.display_name) asc
    limit greatest(p_limit, 0);
end;
$$;

revoke execute on function public.get_xp_leaderboard(integer) from public, anon;
grant execute on function public.get_xp_leaderboard(integer) to authenticated;
revoke execute on function public.get_teacher_leaderboard(integer) from public, anon;
grant execute on function public.get_teacher_leaderboard(integer) to authenticated;

-- ------------------------------------------------------------
-- Verificare dupa rulare: trebuie sa returneze ZERO randuri
--
-- select p.proname
-- from pg_proc p join pg_namespace n on n.oid = p.pronamespace
-- where n.nspname = 'public'
--   and p.proname in ('get_xp_leaderboard', 'get_teacher_leaderboard')
--   and has_function_privilege('anon', p.oid, 'execute');
--
-- Si o numaratoare: elevii pe clasament (acum 1) si profesorii (acum 8)
--
-- select (select count(*) from public.get_xp_leaderboard(500)) as elevi,
--        (select count(*) from public.get_teacher_leaderboard(200)) as profesori;
-- ------------------------------------------------------------
