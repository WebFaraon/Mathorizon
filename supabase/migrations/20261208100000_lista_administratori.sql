-- Lista administratorilor platformei, pentru pagina Profil din consola (nume, poza, de cand sunt administratori).
--
-- Poza sta in metadata contului (auth.users), pe care browserul nu o poate citi pentru alt cont, de aceea o citeste o functie
-- security definer. Raspunde doar pentru administrator sau manager activ (personalul consolei). NU da e-mail sau telefon.
-- Doar citire, nu schimba nimic.

create or replace function public.admin_team()
returns table (user_id uuid, name text, avatar_url text, since timestamptz)
security definer set search_path = public
language plpgsql as $$
begin
  if auth.uid() is null or not public.reg_is_staff() then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select p.user_id,
           coalesce(nullif(btrim(p.real_name), ''), nullif(btrim(p.official_name), ''), nullif(btrim(p.display_name), ''), 'Administrator')::text,
           coalesce(nullif(u.raw_user_meta_data ->> 'custom_avatar_url', ''), nullif(u.raw_user_meta_data ->> 'avatar_url', ''), p.avatar_url)::text,
           u.created_at
      from public.user_profiles p
      join auth.users u on u.id = p.user_id
     where p.role = 'admin'
     order by u.created_at, p.user_id;
end;
$$;

revoke execute on function public.admin_team() from public, anon;
grant execute on function public.admin_team() to authenticated;

-- ------------------------------------------------------------
-- Verificare dupa rulare: trebuie sa returneze ZERO randuri
--
-- select p.proname
-- from pg_proc p join pg_namespace n on n.oid = p.pronamespace
-- where n.nspname = 'public' and p.proname = 'admin_team'
--   and has_function_privilege('anon', p.oid, 'execute');
-- ------------------------------------------------------------
