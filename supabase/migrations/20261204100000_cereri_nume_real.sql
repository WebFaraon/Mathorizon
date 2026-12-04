-- Conturi, Cereri: lista cererilor arată numele REAL spus de persoană în wizardul de la prima conectare.
--
-- Înainte funcția întorcea doar numele din contul Google (metadata), iar un cont nou nu mai are nume în formularul de
-- înregistrare, așa că fiecare cerere apărea „Fără nume” și câmpul Nume oficial era gol, deși persoana își spusese numele.
-- Acum numele real are întâietate, apoi cel din metadata. Aceeași semnătură și aceleași coloane, deci drepturile rămân (create or replace).

create or replace function public.admin_pending_accounts()
returns table(user_id uuid, role text, created_at timestamptz, email text, full_name text)
language plpgsql security definer set search_path = public as $$
begin
  if not public.reg_is_admin() then raise exception 'not authorized'; end if;
  return query
    select up.user_id, up.role, up.created_at, au.email::text,
           coalesce(nullif(up.real_name, ''), au.raw_user_meta_data->>'full_name')::text
    from public.user_profiles up join auth.users au on au.id = up.user_id
    where up.role in ('profesor', 'manager') and up.status = 'pending'
    order by up.created_at asc;
end $$;

-- Verificare: anon și authenticated nu trebuie să poată apela funcția în afara regulii din ea (ea însăși cere admin).
-- Interogarea de mai jos trebuie să dea ZERO rânduri pentru anon.
select grantee, privilege_type
from information_schema.routine_privileges
where routine_schema = 'public' and routine_name = 'admin_pending_accounts' and grantee = 'anon';
