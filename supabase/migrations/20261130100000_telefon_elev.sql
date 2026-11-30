-- Telefonul ELEVULUI (opțional), alături de cel al părintelui.
-- În registrul Sheets rămâne numai telefonul părintelui (în capul coloanei, mereu "Nume Prenume+373XXXXXXXX").
-- Telefonul elevului nu are loc în registru: îl ține platforma, aici. Un elev e găsit după telefonul părintelui
-- și numele lui (cuvintele, fără diacritice, în ordine alfabetică), ca restul legăturilor dintre coloane.
-- Îl văd și îl scriu doar adminul și managerii aprobați (reg_is_staff()). Nimic pentru anon.

create table if not exists public.student_phones (
  parent_phone  text not null,
  name_key      text not null,
  student_phone text not null,
  updated_by    uuid default auth.uid(),
  updated_at    timestamptz not null default now(),
  primary key (parent_phone, name_key),
  constraint student_phones_format check (student_phone ~ '^\+373[67][0-9]{7}$' and parent_phone ~ '^\+373[67][0-9]{7}$')
);

alter table public.student_phones enable row level security;

drop policy if exists student_phones_staff_select on public.student_phones;
create policy student_phones_staff_select on public.student_phones for select to authenticated using (public.reg_is_staff());
drop policy if exists student_phones_staff_insert on public.student_phones;
create policy student_phones_staff_insert on public.student_phones for insert to authenticated with check (public.reg_is_staff());
drop policy if exists student_phones_staff_update on public.student_phones;
create policy student_phones_staff_update on public.student_phones for update to authenticated using (public.reg_is_staff()) with check (public.reg_is_staff());
drop policy if exists student_phones_staff_delete on public.student_phones;
create policy student_phones_staff_delete on public.student_phones for delete to authenticated using (public.reg_is_staff());

revoke all on public.student_phones from anon, public;
grant select, insert, update, delete on public.student_phones to authenticated;

-- verificare (trebuie să dea zero rânduri):
--   select grantee, privilege_type from information_schema.role_table_grants
--    where table_schema = 'public' and table_name = 'student_phones' and grantee in ('anon', 'public');
